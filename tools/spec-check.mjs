#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { checkSpecification } from './spec-check-core.mjs';

const usage = 'Usage: node spec-check.mjs --repo PATH --root PATH [--root PATH ...] --view planned|actual --version 0.2|0.3 --profile classic|compact [--rev HEAD | --worktree] [--links all|scoped] [--json]';
function main(args) {
  if (args.includes('--help')) { console.log(usage); return; }
  const options={roots:[],view:'planned',version:'0.2',profile:'classic',linkScope:'all'};
  let repo='.',rev='HEAD',worktree=false,json=false,explicitRev=false;
  for(let i=0;i<args.length;i++){
    const a=args[i];
    if(a==='--worktree'){worktree=true;continue}
    if(a==='--json'){json=true;continue}
    if(!['--repo','--root','--view','--version','--profile','--rev','--links'].includes(a)||i+1>=args.length||args[i+1].startsWith('--'))throw Error(usage);
    const v=args[++i];
    if(a==='--repo')repo=v;
    else if(a==='--root')options.roots.push(v.replace(/\\/g,'/').replace(/^(?:\.\/)+/,'').replace(/\/$/,'')||'.');
    else if(a==='--view')options.view=v;
    else if(a==='--version')options.version=v.replace(/^v/,'');
    else if(a==='--profile')options.profile=v;
    else if(a==='--rev'){rev=v;explicitRev=true}
    else options.linkScope=v;
  }
  if(!options.roots.length||worktree&&explicitRev)throw Error(usage);
  if(options.roots.some(r=>r.startsWith('/')||r.split('/').includes('..')))throw Error('Roots must be repository-relative');
  const git=(...argv)=>execFileSync('git',['-C',repo,...argv],{encoding:'utf8',maxBuffer:64*1024*1024});
  repo=git('rev-parse','--show-toplevel').trim();
  const sha=git('rev-parse','--verify','--end-of-options',rev+'^{commit}').trim();
  const paths=(worktree?git('ls-files','-z'):git('ls-tree','-r','--name-only','-z',sha)).split('\0').filter(Boolean);
  const trackedPaths=[...new Set(paths)];
  const files=Object.create(null);
  for(const p of trackedPaths.filter(x=>x.toLowerCase().endsWith('.md'))){
    if(worktree){const absolute=resolve(repo,p);if(!absolute.startsWith(resolve(repo)+sep))throw Error('Invalid tracked path '+p);files[p]=readFileSync(absolute,'utf8')}
    else files[p]=git('show',sha+':'+p);
  }
  const result=checkSpecification(files,{...options,trackedPaths});
  result.revision=sha;result.worktree=worktree;
  if(json)console.log(JSON.stringify(result,null,2));
  else{
    console.log((worktree?'Working tree (tracked paths; not revision proof), HEAD ':'Revision ')+sha);
    console.log(JSON.stringify(result.counts,null,2));
    for(const item of result.errors)console.error(item.path+':'+item.line+' ERROR '+item.message);
    for(const item of result.warnings)console.warn(item.path+':'+item.line+' WARNING '+item.message);
    for(const item of result.gaps)console.log(item.path+':'+item.line+' GAP '+item.kind+' '+item.text);
    console.log('Use --json for definition/member index, resolved edges and incoming reference counts.');
  }
  if(result.errors.length)process.exitCode=1;
}
try{main(process.argv.slice(2))}catch(error){console.error(error.message);process.exitCode=2}
