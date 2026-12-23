import { Chess } from '../src/vendor/chess.js'; import { OPENINGS, key } from '../src/js/openings.js';
import { spawn } from 'child_process';
let bad=0; const seen=new Map();
for (const o of OPENINGS){ for(const l of o.lines){ const g=new Chess(); l.sans.forEach((s,i)=>{ const f=g.fen(); let m; try{m=g.move(s)}catch{console.log('ILLEGAL',o.id,l.name,i,s);bad++;throw 0} if(m.san!==s){console.log('SAN',o.id,l.name,s,m.san);bad++}
  const me=m.color===o.side; const k=f+'|'+m.lan; if(!seen.has(k)) seen.set(k,{f,after:g.fen(),san:s,me,o:o.id,l:l.name,i});
  if(me&&i>1&&!o.notes.has(key(l.sans.slice(0,i+1)))) console.log('no note',o.id,l.name,i,s); });
  if((l.sans.length%2===1)!==(o.side==='w')) console.log('ends on opponent move',o.id,l.name);}
 for(const [k,v] of o.next){ const n=k?k.split(' ').length:0; if((n%2===0)===(o.side==='w')&&v.size>1){console.log('TWO CHOICES',o.id,k,[...v]);bad++} } }
console.log(OPENINGS.length,'openings',OPENINGS.reduce((a,o)=>a+o.lines.length,0),'lines',seen.size,'moves; bad',bad);
const jobs=[...seen.values()], fens=[...new Set(jobs.flatMap(j=>[j.f,j.after]))], ev=new Map(); let q=0;
const eng=()=>new Promise(done=>{const p=spawn('node',['node_modules/stockfish/bin/stockfish-18-lite-single.js']);let cur,sc,best,buf='';const nx=()=>{if(q>=fens.length){p.kill();return done()}cur=fens[q++];p.stdin.write(`position fen ${cur}\ngo depth 13\n`)};
 p.stdout.on('data',d=>{buf+=d;let L=buf.split('\n');buf=L.pop();for(const l of L){let m=l.match(/score (cp|mate) (-?\d+).* pv (\S+)/);if(m){sc=m[1]==='cp'?+m[2]:Math.sign(+m[2]||-1)*2000;best=m[3]}if(l.startsWith('bestmove')){ev.set(cur,[sc,best]);nx()}}});nx()});
if(process.argv[2]!=="deep")process.exit();await Promise.all([1,2,3,4].map(eng));
for(const j of jobs){const a=ev.get(j.f),b=ev.get(j.after),loss=a[0]+b[0]; if(loss>(j.me?45:110)) console.log(j.me?'MINE':'opp ',j.o,'|',j.l,'|',Math.floor(j.i/2)+1+(j.i%2?'...':'.')+j.san,'loss',loss,'best',a[1],a[0])}
for(const o of OPENINGS)for(const l of o.lines){const g=new Chess();l.sans.forEach(s=>g.move(s));const e=-ev.get(g.fen())[0];console.log('final',o.id,'|',l.name,e)}
