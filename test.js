'use strict';
const assert=require('node:assert/strict');const G=require('./game.js'),O=require('./objects.js');
function verify(G,O,assert,rng){
 assert(O.length===12,"photo count");assert(new Set(O.map(o=>o.id)).size===O.length,"unique IDs");assert(O.every(o=>o.photo?.url?.startsWith("https://")&&o.photo?.credit&&o.photo?.source&&o.image===o.photo.url),"photo-only");
 assert(G.deck([...O,{id:"text",fact:"No photograph"}]).length===12,"exclude unpictured");
 for(let i=0;i<20;i++){const r=G.newRun("Test","challenge","full");while(G.next(r,O,rng)){assert(r.round.options.length===3&&new Set(r.round.options).size===3&&r.round.options.every(id=>O.some(o=>o.id===id)),"three photo-backed choices");assert(G.guess(r,r.round.id)==="correct","correct");}assert(r.finished&&r.seen.length===12&&new Set(r.seen).size===12&&r.stars===36,"complete unique cycle")}
 const a=G.newRun("Test","adventure","photo");G.next(a,O,rng);const failed=a.round.id;assert(G.skip(a,O,rng)&&a.skipped.includes(failed)&&a.round.id!==failed&&a.lives===5&&a.stars===0&&a.hints===1,"skip without penalty");while(a.round){G.skip(a,O,rng)}assert(a.ended&&!a.finished&&a.skipped.length===12&&new Set(a.skipped).size===12,"all images unavailable");
 const b=G.newRun("Test","adventure","photo");G.next(b,O,rng);assert(G.hint(b)&&!G.hint(b)&&b.hints===0,"one hint");b.stars=4;assert(!G.buy(b),"insufficient");b.stars=15;assert(G.buy(b)&&G.buy(b)&&G.buy(b)&&!G.buy(b)&&b.hints===3&&b.stars===0,"5-star cost and cap");const wrong=b.round.options.find(id=>id!==b.round.id);G.guess(b,wrong);assert(b.lives===4,"wrong costs heart");G.guess(b,b.round.id);assert(b.stars===2,"second attempt");for(let i=0;i<5;i++){G.next(b,O,rng);G.guess(b,b.round.id)}assert(b.lives===5,"replenish");
}
verify(G,O,assert.ok,globalThis.crypto||require('node:crypto').webcrypto);
console.log('PASS: photo-only catalog, 20 cycles, no repeats, skip behavior, three choices, hint price and lives');
