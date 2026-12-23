// engine: every level returns legal moves; JS fallback works
import {boot,ok} from './lib.mjs'; const {b,p}=await boot(500,500);
const r=await p.evaluate(async()=>{const {Engine,LEVELS}=await import('./js/engine.js'),{Chess}=await import('./vendor/chess.js');const e=new Engine(()=>{});const o=[];
 for(let l=0;l<LEVELS.length;l++){const g=new Chess();let t=performance.now(),n=0;for(;n<14;n++){const a=await e.choose(g.history({verbose:true}).map(m=>m.lan),l);g.move({from:a.slice(0,2),to:a.slice(2,4),promotion:a[4]})}o.push(LEVELS[l].name+' '+Math.round((performance.now()-t)/n)+'ms: '+g.history().join(' '))}return o});
console.log(r.join('\n')); await b.close();
