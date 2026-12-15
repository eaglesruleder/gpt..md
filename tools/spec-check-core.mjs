// Structural navigation and documentation checks; no executable semantics.
export function checkSpecification(files, options={}) {
  const version=options.version??"0.2",profile=options.profile??"classic",view=options.view??"planned",roots=options.roots??["."],linkScope=options.linkScope??"all";
  if(!["0.2","0.3"].includes(version)||!["classic","compact"].includes(profile)||!["planned","actual"].includes(view)||!["all","scoped"].includes(linkScope)) throw Error("Unsupported checker configuration");
  const errors=[],warnings=[],gaps=[],references=[],definitions=[],imports=[],edges=[],markdownEdges=[];
  const tracked=new Set(options.trackedPaths??Object.keys(files));
  const issue=(path,line,message)=>errors.push({path,line,message});
  const warn=(path,line,message)=>warnings.push({path,line,message});
  function normalize(p) {
    const out=[];
    for(const part of p.split("/")) {
      if(!part||part===".")continue;
      if(part===".."){if(!out.length)return null;out.pop()}else out.push(part);
    }
    return out.join("/");
  }
  const within=p=>roots.some(r=>r==="."||p===r||p.startsWith(r.replace(/\/$/,"")+"/"));
  const paths=Object.keys(files).sort();
  const selected=paths.filter(p=>within(p)&&(view==="planned"?/(?:^|\/)\.reqs\/\.(?:git|gpt)\.md$/.test(p):!/(?:^|\/)\.reqs\//.test(p)&&/(?:^|\/)\.(?:git|gpt)\.md$/.test(p)));
  const maps=selected.filter(p=>p.endsWith(".gpt.md")),briefs=selected.filter(p=>p.endsWith(".git.md"));
  const mapSet=new Set(maps),selectedSet=new Set(selected);
  if(!maps.length)issue("",0,"No selected technical maps; check indexed roots and view");
  function splitComment(s) {
    let quote="",out="";
    for(let i=0;i<s.length;i++){
      const c=s[i],prev=s[i-1]??"";
      if(quote){out+=" ";if(c==="\\"){if(i+1<s.length){out+=" ";i++}}else if(c===quote)quote="";continue}
      if(c==="/"&&s[i+1]==="/")return {code:out,comment:s.slice(i+2)};
      if(c==='"'||c==="`"||(c==="'"&&!/\w/.test(prev))){quote=c;out+=" ";continue}
      out+=c;
    }
    return {code:out,comment:""};
  }
  function markdownInfo(s){
    const rows=s.split(/\r?\n/), prose=[],heads=[],blocks=[];
    let fence=null,section="",block=null;
    for(let i=0;i<rows.length;i++){
      const line=rows[i],n=i+1;
      const fm=line.match(/^\s{0,3}(`{3,}|~{3,})(.*)$/);
      if(fence){if(fm&&fm[1][0]===fence.mark&&fm[1].length>=fence.length&&!fm[2].trim()){fence=null;block=null}else if(block)block.rows.push({line,n});continue}
      if(fm){fence={mark:fm[1][0],length:fm[1].length};if(section==="Implementation"&&/^(?:pseudoscript)?$/i.test(fm[2].trim())){block={rows:[]};blocks.push(block)}continue}
      const h=line.match(/^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
      if(h){heads.push({level:h[1].length,title:h[2],n});if(h[1].length===2)section=h[2]}
      prose.push({line,n,section});
    }
    return {rows,prose,heads,blocks,unclosed:!!fence};
  }
  const md=new Map(paths.map(p=>[p,markdownInfo(files[p])]));
  function field(s,name){const m=s.match(new RegExp("^\\*\\*"+name+":\\*\\*\\s*(.*?)\\s*$"));return m?m[1].replace(/^`(.*)`$/,"$1"):null}
  function checkOpening(p,isMap){
    const a=md.get(p),r=a.rows;
    if(!new RegExp("^# "+(isMap?"Doc":"Brief")+" — .+").test(r[0]??""))issue(p,1,"Invalid document title");
    if((r[1]??"").trim())issue(p,2,"Expected blank line after title");
    const names=isMap?["Scope","Domain","Status"]:["Scope","Domain","Authority","Status"];
    const values={};
    for(let i=0;i<names.length;i++){const f=names[i],val=field(r[i+2]??"",f);values[f]=val;if(!val)issue(p,i+3,"Missing or misordered "+f+" header")}
    if(!["Domain","Feature","Subsystem"].includes(values.Scope))issue(p,3,"Invalid Scope");
    const allowed=view==="planned"?["Draft","Accepted","Superseded"]:["Draft","Active","Superseded"];
    if(!allowed.includes(values.Status))issue(p,names.length+2,"Invalid Status for "+view);
    if(!isMap&&values.Authority!==(view==="planned"?"Target":"Actual"))issue(p,5,"Authority disagrees with path/view");
    const hs=new Set(a.heads.filter(h=>h.level===2).map(h=>h.title));
    const needed=isMap?["Summary","Implementation"]:profile==="compact"&&view==="planned"?["What it is"]:["What it is","Core Loop","Driving Values","Responsibilities"];
    for(const h of needed)if(!hs.has(h))issue(p,1,"Missing H2 "+h);
    if(isMap){
      const sum=a.prose.filter(x=>x.section==="Summary").map(x=>x.line);
      const fields=profile==="compact"&&view==="planned"?["Goal"]:["Goal","Lifecycle","Rules","State"];
      for(const f of fields)if(!sum.some(l=>new RegExp("^\\*\\*"+f+":\\*\\*").test(l)))issue(p,1,"Missing Summary "+f);
      if(!a.blocks.length)issue(p,1,"No Pseudoscript Implementation fence found");
    }
    if(a.unclosed)issue(p,r.length,"Unclosed code fence");
    const pair=p.replace(isMap?/\.gpt\.md$/:/\.git\.md$/,isMap?".git.md":".gpt.md");
    if(!selectedSet.has(pair))issue(p,1,"Missing paired document "+pair);
  }
  for(const p of selected)checkOpening(p,mapSet.has(p));
  function relative(p,dest){const dir=p.includes("/")?p.slice(0,p.lastIndexOf("/")+1):"";return normalize(dir+dest)}
  function extractRefs(code,p,n,owner){
    const re=/(^|[^\w#?])([#?])([A-Za-z_][A-Za-z0-9_]*)(?:\.([A-Za-z_][A-Za-z0-9_]*))?/g;
    for(const m of code.matchAll(re)){
      if(m[2]==="#"&&/^(?:region|endregion)$/.test(m[3]))continue;
      references.push({path:p,line:n,kind:m[2],name:m[3],member:m[4]??null,owner:owner?.name??null});
    }
  }
  function indexMember(def,code,n){
    // Direct named members: bare names, operations, typed fields, derived
    // views and simple groups. Do not parse expressions or deeper steps.
    const m=code.match(/^([A-Za-z_]\w*)\s*(?:\([^)]*\)|(?=\?|[:,;=]|$)|(?=→))/);
    if(!m)return;
    const add=name=>{if(!def.members.some(x=>x.name===name))def.members.push({name,line:n})};
    add(m[1]);
    const re=/(?:^|[,;])\s*([A-Za-z_]\w*)\s*\??\s*(?=[:,;=()]|$)/g;
    if(!code.includes("(")||code.includes(";"))for(const mm of code.matchAll(re))add(mm[1]);
  }
  for(const p of maps){
    const a=md.get(p);let seenDefinition=false;
    for(const block of a.blocks){
      let owner=null,body=[];
      function finish(){
        if(owner&&body.length){
          const indent=Math.min(...body.map(x=>x.indent));
          for(const x of body)if(x.indent===indent)indexMember(owner,x.code,x.n);
        }
        body=[];
      }
      for(const {line,n} of block.rows){
        const {code,comment}=splitComment(line);
        const c=code.trim();
        const undefinedComment=comment.match(/^\s*Undefined\s*:\s*(.*)$/i);
        if(undefinedComment)gaps.push({path:p,line:n,kind:"Undefined",text:undefinedComment[1]});
        if(!c)continue;
        if(c.startsWith("@")){
          if(seenDefinition)issue(p,n,"Import after definition");
          const raw=c.slice(1).trim(),dest=relative(p,raw);
          if(!raw||!dest||!mapSet.has(dest))issue(p,n,"Invalid import in selected view: "+raw);
          if(imports.some(x=>x.path===p&&x.target===dest))warn(p,n,"Duplicate import "+raw);
          imports.push({path:p,line:n,target:dest,raw});
          continue;
        }
        const indent=(code.match(/^[ \t]*/)?.[0]??"").replace(/\t/g,"    ").length;
        const decl=indent===0?c.match(/^(?:(?:class|struct|interface|enum|trait|record|component|service)\s+)?([A-Za-z_]\w*)(?:\s*:\s*[A-Za-z_][\w., <>]*?)?\s*(?:\{(.*))?$/):null;
        if(decl){
          finish();
          owner={path:p,line:n,name:decl[1],members:[]};definitions.push(owner);
          seenDefinition=true;
          if(decl[2]?.trim())indexMember(owner,decl[2].replace(/\}\s*$/,"").trim(),n);
        }else if(owner&&indent>0)body.push({indent,code:c,n});
        else if(indent===0&&c==="}"){finish();owner=null}
        extractRefs(code,p,n,owner);
      }
      finish();
    }
  }
  const byName=new Map();
  for(const d of definitions){
    const a=byName.get(d.name)??[];a.push(d);byName.set(d.name,a);
  }
  for(const [name,ds] of byName){
    const counts=new Map();for(const d of ds)counts.set(d.path,(counts.get(d.path)??0)+1);
    for(const [p,n] of counts)if(n>1)issue(p,ds.find(x=>x.path===p).line,"Duplicate definition "+name+" in document");
  }
  for(const r of references){
    const all=byName.get(r.name)??[];
    if(r.kind==="?"){
      if(all.length)issue(r.path,r.line,"Stale class dependency ?"+r.name);
      else gaps.push({path:r.path,line:r.line,kind:"Dependency",text:r.name+(r.member?"."+r.member:"")});
      continue;
    }
    const visible=new Set([r.path,...imports.filter(x=>x.path===r.path).map(x=>x.target)]);
    const local=all.filter(d=>visible.has(d.path));
    const candidates=version==="0.2"?local:all.length<=1?all:local;
    if(candidates.length!==1){
      issue(r.path,r.line,candidates.length>1||version==="0.3"&&all.length>1?"Ambiguous #"+r.name:"Missing or not imported #"+r.name);
      continue;
    }
    const d=candidates[0],member=r.member?d.members.find(m=>m.name===r.member):null;
    if(r.member&&!member){issue(r.path,r.line,"Unindexed or missing member #"+r.name+"."+r.member);continue}
    edges.push({from:{path:r.path,line:r.line,definition:r.owner},to:{path:d.path,line:member?.line??d.line,definition:d.name,member:r.member}});
  }
  for(const p of briefs)for(const {line,n} of md.get(p).prose){
    if(/\b(?:Open|Investigate)\b/.test(line)&&!/^#/.test(line))gaps.push({path:p,line:n,kind:/\bInvestigate\b/.test(line)?"Investigate mention":"Open mention",text:line.trim()});
  }
  function slug(title){return title.toLowerCase().replace(/<[^>]+>/g,"").replace(/[`*_~]/g,"").replace(/[^\p{L}\p{N}\p{M}\s_-]/gu,"").replace(/\s/g,"-")}
  const slugMaps=new Map();
  for(const [p,a] of md){const used=new Set(),s=new Map();for(const h of a.heads){const base=slug(h.title);let name=base,i=1;while(used.has(name))name=base+"-"+i++;used.add(name);s.set(name,h)}slugMaps.set(p,s)}
  let localLinks=0,externalLinks=0;
  for(const p of (linkScope==="all"?paths:selected)){
    for(const {line,n} of md.get(p).prose){
      const clean=line.replace(/`+[^`]*`+/g,m=>" ".repeat(m.length));
      const re=/!?\[[^\]\n]*\]\(\s*(<[^>\n]+>|(?:\\.|[^()\s])+)(?:\s+["'][^"']*["'])?\s*\)/g;
      for(const m of clean.matchAll(re)){
        let dest=m[1].replace(/^<|>$/g,"");
        if(/^(?:[A-Za-z][\w+.-]*:|\/\/)/.test(dest)){externalLinks++;continue}
        localLinks++;
        let [path,fragment]=dest.split(/#(.*)/s);
        try{path=decodeURIComponent(path);if(fragment!==undefined)fragment=decodeURIComponent(fragment)}catch{issue(p,n,"Malformed URL encoding in "+dest);continue}
        const target=path?(path.startsWith("/")?normalize(path):relative(p,path)):p;
        const exists=target!==null&&(tracked.has(target)||[...tracked].some(x=>x.startsWith(target.replace(/\/$/,"")+"/")));
        if(!exists){issue(p,n,"Missing local link "+dest);continue}
        markdownEdges.push({from:{path:p,line:n,label:m[0].slice(0,m[0].indexOf("](")+1)},to:{path:target,fragment:fragment??null}});
        if(fragment&&md.has(target)){
          const h=slugMaps.get(target).get(fragment);
          if(!h)issue(p,n,"Missing heading fragment "+dest);
          else if(target.endsWith("/.reqs/.git.md")&&h.level===3){
            if(!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(h.title))issue(p,n,"Referenced Target H3 is not a clause slug: "+dest);
            if(md.get(target).heads.filter(x=>x.level===3&&x.title===h.title).length!==1)issue(p,n,"Ambiguous Target clause "+dest);
          }
        }else if(fragment&&!md.has(target))warn(p,n,"Fragment not checked for non-Markdown target "+dest);
      }
    }
  }
  const incoming=definitions.flatMap(d=>[{path:d.path,line:d.line,definition:d.name,member:null,count:edges.filter(e=>e.to.path===d.path&&e.to.definition===d.name&&e.to.member===null).length},...d.members.map(m=>({path:d.path,line:m.line,definition:d.name,member:m.name,count:edges.filter(e=>e.to.path===d.path&&e.to.definition===d.name&&e.to.member===m.name).length}))]);
  return {version,profile,view,roots,counts:{maps:maps.length,briefs:briefs.length,definitions:definitions.length,imports:imports.length,established:references.filter(r=>r.kind==="#").length,dependencies:references.filter(r=>r.kind==="?").length,localLinks,externalLinks,errors:errors.length,warnings:warnings.length,gaps:gaps.length},errors,warnings,gaps,definitions,imports,references,edges,markdownEdges,incoming};
}

export function compareReferences(previous,current) {
  // Compare stable source and destination identities, not line positions.
  // Counts preserve multiplicity. Resolved # symbol is the same as its target
  // definition/member name; changing a path can therefore retarget a stable use.
  if(previous.view!==current.view)throw Error("Compare matching planned or actual views separately");
  function group(edges,kind){
    const groups=new Map();
    for(const e of edges){
      const source=kind==="symbol"?{path:e.from.path,definition:e.from.definition??null,symbol:e.to.definition+(e.to.member?"."+e.to.member:"")}:{path:e.from.path,label:e.from.label};
      const target=kind==="symbol"?{path:e.to.path,definition:e.to.definition,member:e.to.member??null}:{path:e.to.path,fragment:e.to.fragment??null};
      const key=JSON.stringify(source),dest=JSON.stringify(target);
      if(!groups.has(key))groups.set(key,{source,destinations:new Map()});
      const ds=groups.get(key).destinations;
      if(!ds.has(dest))ds.set(dest,{...target,count:0,lines:[]});
      const item=ds.get(dest);item.count++;item.lines.push(e.from.line);
    }
    return groups;
  }
  function diff(kind,oldEdges,newEdges){
    const old=group(oldEdges,kind),now=group(newEdges,kind),changes=[];
    for(const key of [...new Set([...old.keys(),...now.keys()])].sort()){
      const a=old.get(key),b=now.get(key);
      const before=[...(a?.destinations.values()??[])],after=[...(b?.destinations.values()??[])];
      const signature=xs=>JSON.stringify(xs.map(({lines,...x})=>x).sort((x,y)=>JSON.stringify(x).localeCompare(JSON.stringify(y))));
      if(signature(before)===signature(after))continue;
      const destinationChanged=!!a&&!!b&&(before.some(x=>!b.destinations.has(JSON.stringify(Object.fromEntries(Object.entries(x).filter(([k])=>k!=="count"&&k!=="lines")))))||after.some(x=>!a.destinations.has(JSON.stringify(Object.fromEntries(Object.entries(x).filter(([k])=>k!=="count"&&k!=="lines"))))));
      changes.push({kind,source:(b??a).source,change:!a?"added":!b?"removed":destinationChanged?"destination-changed":"count-changed",before,after});
    }
    return changes;
  }
  return {complete:previous.errors.length===0&&current.errors.length===0,previousErrors:previous.errors.length,currentErrors:current.errors.length,changes:[...diff("symbol",previous.edges,current.edges),...diff("markdown",previous.markdownEdges??[],current.markdownEdges??[])]};
}
