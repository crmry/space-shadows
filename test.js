'use strict';
const assert=require('node:assert/strict'),G=require('./game.js'),O=require('./objects.js');
function verify(G,O,assert,rng){
 const N=O.length;
 assert(N===228,"catalog size");
 assert(new Set(O.map(o=>o.id)).size===N&&new Set(O.map(o=>o.name)).size===N&&new Set(O.map(o=>o.photo.url)).size===N,"unique data");
 assert(O.every(o=>o.photo.url.startsWith("https://")&&o.photo.source.startsWith("https://")&&o.photo.credit&&o.clue&&o.fact),"photo metadata");
 for(let i=0;i<20;i++){const r=G.newRun("Test","challenge","photo");while(G.next(r,O,rng)){const q=r.round,correct=O.find(o=>o.id===q.id);assert(q.options.length===3&&new Set(q.options).size===3&&q.options.includes(q.id),"three choices");const available=O.filter(o=>o.id!==q.id&&o.category===correct.category).length;assert(q.options.filter(id=>id!==q.id&&O.find(o=>o.id===id).category===correct.category).length===Math.min(2,available),"category difficulty");assert(G.guess(r,q.id)==="correct","correct");}assert(r.finished&&r.seen.length===N&&new Set(r.seen).size===N&&r.stars===3*N,"complete unique cycle");}
 const a=G.newRun("Test","adventure","photo");G.next(a,O,rng);const id=a.round.id;assert(G.skip(a,O,rng)&&a.skipped.includes(id)&&a.lives===5&&a.stars===0&&a.hints===1,"skip no penalty");
 const b=G.newRun("Test","adventure","photo");G.next(b,O,rng);assert(G.hint(b)&&!G.hint(b)&&b.hints===0,"hint limit");b.stars=15;assert(G.buy(b)&&G.buy(b)&&G.buy(b)&&!G.buy(b)&&b.stars===0,"hint cost and cap");G.guess(b,b.round.options.find(id=>id!==b.round.id));G.guess(b,b.round.id);assert(b.stars===2&&b.lives===4,"score");for(let i=0;i<5;i++){G.next(b,O,rng);G.guess(b,b.round.id)}assert(b.lives===5,"restore life");
}
verify(G,O,assert.ok,globalThis.crypto||require('node:crypto').webcrypto);
console.log('PASS: photo catalog, 20 cycles, category choices, scoring, hints, lives and skip');
