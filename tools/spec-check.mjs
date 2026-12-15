#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { checkSpecification, compareReferences } from './spec-check-core.mjs';

const usage = 'Usage: node spec-check.mjs --repo PATH --root PATH [--root PATH ...] --view planned|actual --version 0.2|0.3 --profile classic|compact [--rev HEAD | --worktree] [--links all|scoped] [--compare REV [--base-version 0.2|0.3] [--base-profile classic|compact]] [--json]';
function main(args) {
  if (args.includes('--help')) { console.log(usage); return; }
  const options={roots:[],view:'planned',version:'0.2',profile:'classic',linkScope:'all'};
  let repo='.',rev='HEAD',worktree=false,json=false,explicitRev=false,compare=null,baseVersion=null,baseProfile=null;
  for(let i=0;i<args.length;i++){
    const a=args[i];
    if(a==='--worktree'){worktree=true;continue}
    if(a==='--json'){json=true;continue}
    if(!['--repo','--root','--view','--version','--profile','--rev','--links','--compare','--base-version','--base-profile'].includes(a)||i+1>=args.length||args[i+1].startsWith('--'))throw Error(usage);
    const v=args[++i];
    if(a==='--repo')repo=v;
    else if(a==='--root')options.roots.push(v.replace(/\\/g,'/').replace(/^(?:\.\/)+/,'').replace(/\/$/,'')||'.');
    else if(a==='--view')options.view=v;
    else if(a==='--version')options.version=v.replace(/^v/,'');
    else if(a==='--profile')options.profile=v;
    else if(a==='--rev'){rev=v;explicitRev=true}
    else if(a==='--links')options.linkScope=v;
    else if(a==='--compare')compare=v;
    else if(a==='--base-version')baseVersion=v.replace(/^v/,'');
    else if(a==='--base-profile')baseProfile=v;
  }
  if(!options.roots.length||worktree&&explicitRev||!compare&&(baseVersion||baseProfile))throw Error(usage);
  if(options.roots.some(r=>r.startsWith('/')||r.split('/').includes('..')))throw Error('Roots must be repository-relative');
  const git=(...argv)=>execFileSync('git',['-C',repo,...argv],{encoding:'utf8',maxBuffer:64*1024*1024});
  repo=git('rev-parse','--show-toplevel').trim();
  const sha=git('rev-parse','--verify','--end-of-options',rev+'^{commit}').trim();
  function readSnapshot(revision,fromWorktree,config){
  const paths=(fromWorktree?git('ls-files','-z'):git('ls-tree','-r','--name-only','-z',revision)).split('\0').filter(Boolean);
  const trackedPaths=[...new Set(paths)];
  const files=Object.create(null);
  for(const p of trackedPaths.filter(x=>x.toLowerCase().endsWith('.md'))){
    if(fromWorktree){const absolute=resolve(repo,p);if(!absolute.startsWith(resolve(repo)+sep))throw Error('Invalid tracked path '+p);files[p]=readFileSync(absolute,'utf8')}
    else files[p]=git('show',revision+':'+p);
  }
  const snapshot=checkSpecification(files,{...config,trackedPaths});
  snapshot.revision=revision;snapshot.worktree=fromWorktree;
  return snapshot;
  }
  const result=readSnapshot(sha,worktree,options);
  if(compare){
    const baseline=git('rev-parse','--verify','--end-of-options',compare+'^{commit}').trim();
    const prior=readSnapshot(baseline,false,{...options,version:baseVersion??options.version,profile:baseProfile??options.profile});
    result.comparison={revision:baseline,version:prior.version,profile:prior.profile,errors:prior.errors,...compareReferences(prior,result)};
  }
  if(json)console.log(JSON.stringify(result,null,2));
  else{
    console.log((worktree?'Working tree (tracked paths; not revision proof), HEAD ':'Revision ')+sha);
    console.log(JSON.stringify(result.counts,null,2));
    for(const item of result.errors)console.error(item.path+':'+item.line+' ERROR '+item.message);
    for(const item of result.warnings)console.warn(item.path+':'+item.line+' WARNING '+item.message);
    for(const item of result.gaps)console.log(item.path+':'+item.line+' GAP '+item.kind+' '+item.text);
    if(result.comparison){
      console.log('Reference comparison against '+result.comparison.revision+'; complete='+result.comparison.complete+'; changes='+result.comparison.changes.length);
      for(const error of result.comparison.errors)console.error('BASE '+error.path+':'+error.line+' ERROR '+error.message);
      for(const change of result.comparison.changes)console.log('REVIEW '+JSON.stringify(change));
    }
    console.log('Use --json for definition/member index, resolved edges and incoming reference counts.');
  }
  if(result.errors.length||result.comparison&&!result.comparison.complete)process.exitCode=1;
}
try{main(process.argv.slice(2))}catch(error){console.error(error.message);process.exitCode=2}
