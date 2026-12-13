'use strict';
const SpaceGame=(function engine(){
 const MAX_LIVES=5, MAX_HINTS=3, HINT_COST=5;
 function rand(n,rng=globalThis.crypto){if(!Number.isInteger(n)||n<1||n>0x100000000)throw Error("Invalid random range");const v=new Uint32Array(1),limit=0x100000000-0x100000000%n;do{rng.getRandomValues(v)}while(v[0]>=limit);return v[0]%n}
 function shuffle(list,rng){const a=list.slice();for(let i=a.length-1;i>0;i--){const j=rand(i+1,rng);[a[i],a[j]]=[a[j],a[i]]}return a}
 function deck(objects){return objects.filter(o=>o.photo?.url&&o.photo?.source&&o.photo?.credit)}
 function options(objects,o,rng){const pool=objects.filter(x=>x.id!==o.id);const different=shuffle(pool.filter(x=>x.category!==o.category),rng);const same=shuffle(pool.filter(x=>x.category===o.category),rng);return shuffle([o,...different.concat(same).slice(0,2)],rng).map(x=>x.id)}
 function newRun(name,mode,type){return {name:name.trim().slice(0,24)||"Explorer",mode:mode==="challenge"?"challenge":"adventure",type:"photo",stars:0,earned:0,lives:5,hints:1,streak:0,bestStreak:0,seen:[],found:[],skipped:[],round:null,ended:false,finished:false}}
 function next(run,objects,rng){if(run.ended||run.lives===0||run.round&&!run.round.solved)return false;const pool=deck(objects,run.type),left=pool.filter(o=>!run.seen.includes(o.id));if(!left.length){run.ended=true;run.finished=run.found.length===pool.length;run.round=null;return false}const o=shuffle(left,rng)[0];run.seen.push(o.id);run.round={id:o.id,options:options(pool,o,rng),wrong:[],hint:false,solved:false,gain:0,restored:false};return true}
 function skip(run,objects,rng){const r=run.round;if(!r||r.solved||run.ended)return false;run.skipped??=[];if(!run.skipped.includes(r.id))run.skipped.push(r.id);run.round=null;next(run,objects,rng);return true}
 function buy(run){if(run.ended||run.lives===0||run.hints>=MAX_HINTS||run.stars<HINT_COST)return false;run.stars-=HINT_COST;run.hints++;return true}
 function hint(run){const r=run.round;if(!r||r.solved||r.hint||run.ended||run.lives===0||!run.hints)return false;run.hints--;r.hint=true;return true}
 function guess(run,id){const r=run.round;if(!r||r.solved||run.ended||!run.lives||!r.options.includes(id)||r.wrong.includes(id))return "ignored";if(id!==r.id){r.wrong.push(id);run.lives--;run.streak=0;if(!run.lives&&run.mode==="challenge")run.ended=true;return "wrong"}r.solved=true;r.gain=3-r.wrong.length;run.stars+=r.gain;run.earned+=r.gain;run.found.push(r.id);if(!r.wrong.length){run.streak++;run.bestStreak=Math.max(run.bestStreak,run.streak);if(run.streak%5===0&&run.lives<MAX_LIVES){run.lives++;r.restored=true}}return "correct"}
 function resume(run){if(run.mode!=="adventure"||run.lives!==0||run.ended)return false;run.lives=5;run.streak=0;return true}
 function mask(s,name){return String(s).replace(new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),"This object")}
 return {MAX_LIVES,MAX_HINTS,HINT_COST,rand,shuffle,deck,options,newRun,next,skip,buy,hint,guess,resume,mask};
})();
if(typeof module!=='undefined')module.exports=SpaceGame;
if(typeof document!=='undefined'){const launch=()=>{try{(function browser(G,objects){
 const $=id=>document.getElementById(id), key="space-shadows-v2", map=new Map(objects.map(o=>[o.id,o]));
 let store={run:null,board:[],collections:{}}, available=true;
 try{const raw=JSON.parse(localStorage.getItem(key));if(raw&&Array.isArray(raw.board)&&raw.collections&&typeof raw.collections==="object")store=raw}catch{available=false}
 // Preserve compatible photo runs, archive retired mixed-deck runs rather than reusing their scores.
 let run=store.run, view="start", imageReady=false, imageFailed=false, renderedId=null, loadToken=0, feedback="";
 store.board=store.board.filter(x=>x&&typeof x.name==="string"&&Number.isFinite(x.stars));
 if(run){const valid=typeof run.name==="string"&&Number.isInteger(run.lives)&&run.lives>=0&&run.lives<=5&&Number.isInteger(run.stars)&&run.stars>=0&&Number.isInteger(run.hints)&&run.hints>=0&&run.hints<=3&&run.type==="photo"&&Array.isArray(run.seen)&&Array.isArray(run.found)&&run.seen.every(id=>map.has(id))&&run.found.every(id=>map.has(id))&&(!run.round||map.has(run.round.id)&&run.round.options?.length===3&&run.round.options.every(id=>map.has(id)));if(!valid){store.retiredRun=run;run=null}else run.skipped??=[];}
 text("catalog-count",objects.length+" space discoveries with real NASA photographs.");
 const pages=["start","play","end","leaderboard","gallery"];
 function save(){store.run=run;try{if(available)localStorage.setItem(key,JSON.stringify(store))}catch{available=false}$("storage-note").hidden=available}
 function show(page){if(page!=="play"&&view==="play"){loadToken++;renderedId=null;imageReady=false;}view=page;for(const p of pages)$(p).hidden=p!==page;window.scrollTo(0,0)}
 function text(id,value){$(id).textContent=value}
 function update(){text("stars",run?.stars??0);if(!run)return;const n=G.deck(objects,run.type).length;text("hearts","♥".repeat(run.lives)+"♡".repeat(5-run.lives));text("lives",run.lives+" of 5 lives");text("hints",run.hints+"/3");text("streak",(run.streak%5)+"/5");text("player",run.name+" · "+(run.mode==="challenge"?"Challenge":"Adventure")+" · "+run.found.length+" discovered");text("progress-text",run.seen.length+" of "+n);$("progress").max=n;$("progress").value=run.seen.length}
 function home(){show("start");$("continue").hidden=!run||run.ended;if(run)$("nickname").value=run.name;update()}
 function start(mode){if(run&&!run.ended&&!confirm("Start a new run? Your discovery collection is kept, but this unfinished run will end."))return;if(run&&!run.ended)record();run=G.newRun($("nickname").value,mode,"photo");feedback="";renderedId=null;G.next(run,objects);save();render()}
 function record(){if(!run||run.recorded)return;run.ended=true;run.recorded=true;if(!run.skipped?.length)store.board.push({name:run.name,mode:run.mode,type:run.type,stars:run.stars,found:run.found.length,streak:run.bestStreak,date:Date.now()});store.board.sort((a,b)=>b.stars-a.stars||b.found-a.found||b.streak-a.streak||a.date-b.date);store.board=store.board.slice(0,200);save()}
 function collect(){const k=run.name.toLocaleLowerCase();if(!Object.prototype.hasOwnProperty.call(store.collections,k))Object.defineProperty(store.collections,k,{value:[],enumerable:true,writable:true,configurable:true});const a=store.collections[k];if(!a.includes(run.round.id))a.push(run.round.id)}
 function end(){if(run.ended)record();show("end");update();text("end-title",run.finished?"You found them all!":run.mode==="adventure"&&!run.ended?"Time to recharge":run.skipped?.length&&!run.found.length?"Photos could not be loaded":"Great exploring!");text("end-message",run.stars+" stars · "+run.found.length+" discoveries · Best streak "+run.bestStreak+(run.skipped?.length?" · "+run.skipped.length+" unavailable photos skipped. This run is not ranked.":""));$("recover").hidden=run.ended||run.mode!=="adventure"||run.lives!==0}
 function loadPhoto(q,o){
  const token=++loadToken;imageReady=false;imageFailed=false;const img=$("object-image");img.hidden=true;img.removeAttribute("src");$("image-status").hidden=false;text("image-status","Loading space photograph…");text("photo-note","");
  const loader=new Image();loader.referrerPolicy="no-referrer";
  const isCurrent=()=>token===loadToken&&run?.round?.id===q.id;
  const onFailure=()=>{if(!isCurrent()||imageReady||imageFailed)return;imageFailed=true;img.hidden=true;
   if(q.solved){text("image-status","Photo is unavailable. You can continue to the next discovery.");render();return}
   feedback="A photo was unavailable, so we skipped it. No hearts or stars lost.";G.skip(run,objects);save();render();
  };
  loader.onload=()=>{if(!isCurrent()||imageFailed)return;if(!loader.naturalWidth||!loader.naturalHeight){onFailure();return}imageReady=true;img.src=loader.src;img.hidden=false;$("image-status").hidden=true;render()};
  loader.onerror=onFailure;loader.src=o.photo.url;
  // Do not leave a child stuck on a stalled download. This is a network timeout, not a guessing timer.
  setTimeout(()=>{if(isCurrent()&&!imageReady&&!imageFailed)onFailure()},15000);
 }
 function render(){if(!run){home();return}if(run.ended||!run.lives){end();return}if(!run.round){G.next(run,objects);save();if(run.ended){end();return}}const q=run.round,o=map.get(q.id);if(!o){home();return}show("play");update();
 if(renderedId!==q.id){renderedId=q.id;loadPhoto(q,o)}
 $("object-image").classList.toggle("mystery",!q.solved);$("object-image").alt=q.solved?"Photograph of "+o.name:"Mystery space photograph";text("question",q.solved?"Yes! It is "+o.name+".":"What is this space object?");if(imageReady)text("photo-note","Real space photograph · color may be scientifically processed.");
 const host=$("answers");host.replaceChildren();for(const id of q.options){const b=document.createElement("button");b.className="answer";b.textContent=map.get(id).name;b.disabled=!imageReady||q.solved||q.wrong.includes(id);if(q.solved&&id===q.id)b.classList.add("correct");b.onclick=()=>{if(!imageReady)return;const outcome=G.guess(run,id);if(outcome==="correct"){collect();feedback="+"+q.gain+" stars"+(q.restored?" · +1 heart!":"")}else if(outcome==="wrong")feedback="Not this one. Try another. −1 heart.";save();render()};host.append(b)}
 text("message",q.solved?"+"+q.gain+" stars"+(q.restored?" · +1 heart restored!":""):feedback|| (q.wrong.length?"Not this one. Try another.":"Choose an answer when you're ready."));$("clue").hidden=!q.hint||q.solved;text("clue","Hint: "+G.mask(o.clue,o.name));$("fact").hidden=!q.solved;text("fact",o.fact);$("credit").hidden=!q.solved||!o.photo;if(o.photo){$("credit").href=o.photo.source;text("credit","Photo: "+o.photo.credit)}$("clue-button").disabled=!imageReady||q.solved||q.hint||run.hints===0;$("buy").disabled=!imageReady||run.stars<G.HINT_COST||run.hints>=G.MAX_HINTS;$("next").disabled=!q.solved;
 }
 function ranks(){show("leaderboard");const items=store.board.filter(x=>x.type==="photo"&&x.mode===$("rank-mode").value);const host=$("ranks");host.replaceChildren();const best=new Set();for(const a of items){const k=a.name.toLocaleLowerCase();if(best.has(k))continue;best.add(k);const li=document.createElement("li");li.textContent=a.name+" — "+a.stars+" ★ · "+a.found+" discoveries";host.append(li);if(best.size>=20)break}if(!best.size){const li=document.createElement("li");li.textContent="No finished runs yet.";host.append(li)}}
 function gallery(){show("gallery");const name=run?.name||$("nickname").value.trim()||"Explorer";const ids=(Object.prototype.hasOwnProperty.call(store.collections,name.toLocaleLowerCase())?store.collections[name.toLocaleLowerCase()]:[]).filter(id=>map.has(id));text("gallery-info",name+" · "+ids.length+" discoveries");const host=$("gallery-list");host.replaceChildren();for(const id of ids){const o=map.get(id);if(!o)continue;const card=document.createElement("article");const h=document.createElement("h3");h.textContent=o.name;card.append(h);if(o.photo){const img=document.createElement("img");img.src=o.photo.url;img.alt=o.name;img.loading="lazy";img.referrerPolicy="no-referrer";img.onerror=()=>card.remove();card.append(img);const a=document.createElement("a");a.href=o.photo.source;a.target="_blank";a.rel="noopener noreferrer";a.textContent=o.photo.credit;card.append(a)}const p=document.createElement("p");p.textContent=o.fact;card.append(p);host.append(card)}}
 $("adventure").onclick=()=>start("adventure");$("challenge").onclick=()=>start("challenge");$("continue").onclick=()=>{renderedId=null;feedback="";render()};$("home").onclick=home;$("rank").onclick=ranks;$("collection").onclick=gallery;$("rank-mode").onchange=ranks;
 $("buy").onclick=()=>{if(imageReady&&G.buy(run)){feedback="One hint added. −"+G.HINT_COST+" stars.";save();render()}};$("clue-button").onclick=()=>{if(imageReady&&G.hint(run)){save();render()}};$("next").onclick=()=>{if(!run.round?.solved)return;feedback="";G.next(run,objects);save();render()};$("recover").onclick=()=>{if(G.resume(run)){feedback="Five hearts restored. Keep exploring!";save();render()}};$("finish").onclick=()=>{if(confirm("End this run and save your score?")){record();end()}};$("new-game").onclick=home;
 save();if(run&&!run.ended)render();else home();
 for(const id of ['home','rank','collection','adventure','challenge','continue'])$(id).disabled=false;
 $('boot-status').hidden=true;
})(SpaceGame,SPACE_OBJECTS);}catch(e){console.error('Space Shadows startup failed',e);const el=document.getElementById('boot-status');if(el){el.hidden=false;el.textContent='Game could not start. Please reload this page.';}}};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',launch,{once:true});else launch();}
