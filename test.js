'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const O = require('./objects.js'), G = require('./game.js');
assert.equal(O.length, 500);
assert.equal(new Set(O.map(o => o.id)).size,500);
assert.equal(new Set(O.map(o => o.name.normalize('NFKC').toLowerCase())).size,500);
assert.equal(new Set(O.map(o => o.image)).size,500);
for(const o of O){for(const k of ['id','name','clue','fact','image','category','family','source'])assert.ok(typeof o[k]==='string'&&o[k].length,`${o.id}: ${k}`);assert.ok(fs.existsSync(path.join(__dirname,o.image)),o.image);assert.ok(o.fact.split(/[.!?](?:\s+|$)/).filter(Boolean).length<=2,o.id);assert.ok(o.clue.split(/[.!?](?:\s+|$)/).filter(Boolean).length<=1,o.id)}
console.log('PASS: 500 unique IDs, names and image paths; 500 image files; required fields and trivia length.');
for(let cycle=0;cycle<20;cycle++){
 let state=G.cleanState(null,O), queue=G.remaining(O,state.seen);
 assert.equal(queue.length,500);
 for(let i=0;i<500;i++){
   if(i%7===0){state=G.cleanState(JSON.parse(JSON.stringify(state)),O);queue=G.remaining(O,state.seen);assert.equal(queue.length,500-i)}
   const o=queue.shift();G.markShown(state,o);
   for(const count of [2,3]){const opts=G.choices(O,o,count);assert.equal(opts.length,count);assert.equal(new Set(opts.map(x=>x.id)).size,count);assert.equal(opts.filter(x=>x.id===o.id).length,1);assert.equal(new Set(opts.map(G.visual)).size,count)}
 }
 assert.equal(new Set(state.seen).size,500);assert.equal(G.remaining(O,state.seen).length,0);
}
console.log('PASS: 20 complete cycles, 10,000 object presentations, simulated reload every 7 objects, zero repeats; 20,000 choice sets verified.');
const order1=G.remaining(O,[]).map(o=>o.id).join();const order2=G.remaining(O,[]).map(o=>o.id).join();assert.notEqual(order1,order2);console.log('PASS: fresh randomized orders differ.');
const clean=G.cleanState({seen:[O[0].id,O[0].id,'unknown'],stars:99,count:4},O);assert.equal(clean.seen.length,1);assert.equal(clean.stars,1);assert.equal(clean.count,2);console.log('PASS: saved-state validation.');
