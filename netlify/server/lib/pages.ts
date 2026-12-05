import { esc } from "./util.ts";

import { MARK } from "./logo.ts";
export { FAVICON } from "./logo.ts";

const CSS = `
:root{--paper:#FBF4E4;--paper2:#F3E7CC;--kraft:#E3C796;--kraft-d:#C9A66D;--ink:#1E2A3A;--muted:#6B6457;--red:#B3122B;--red-d:#86091D;--navy:#1F3A7A;--gold:#E2A33A;--pine:#2E6B4F;
--serif:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;--type:"American Typewriter","Courier Prime","Courier New",Courier,monospace;--hand:"Snell Roundhand","Segoe Script","Apple Chancery","Dancing Script","Brush Script MT",cursive;--sans:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
--air:repeating-linear-gradient(135deg,var(--red) 0 14px,var(--paper) 14px 22px,var(--navy) 22px 36px,var(--paper) 36px 44px)}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper2);color:var(--ink);font:18px/1.55 var(--serif);min-height:100svh;
 background-image:radial-gradient(rgba(120,90,40,.07) 1px,transparent 1.2px),radial-gradient(rgba(120,90,40,.05) 1px,transparent 1.2px);background-size:22px 22px,13px 13px;background-position:0 0,7px 11px}
a{color:var(--navy)}
:focus-visible{outline:3px solid var(--navy);outline-offset:3px}
[hidden]{display:none!important}
h1,h2,h3{font-family:var(--serif);font-weight:700;letter-spacing:-.01em;margin:0;line-height:1.08}
.top{display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:1120px;margin:0 auto;padding:16px 20px}
.logo{display:inline-flex;align-items:center;gap:9px;text-decoration:none;color:var(--ink);font:700 27px/1 var(--serif);letter-spacing:-.01em}
.logo .mark{filter:drop-shadow(0 2px 1px rgba(80,10,20,.25))}
.lbl{font:700 13px/1.2 var(--type);letter-spacing:.04em;color:var(--muted)}
.inp{width:100%;font:18px/1.3 var(--serif);padding:13px 14px;border:2px solid #D8C8A6;border-radius:10px;background:#FFFDF7;color:var(--ink)}
.inp:focus{outline:0;border-color:var(--navy)}
textarea.inp{min-height:96px;resize:vertical}
.btn{appearance:none;border:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;font:700 18px/1 var(--sans);padding:16px 22px;border-radius:12px;background:var(--red);color:#fff;box-shadow:0 4px 0 var(--red-d);text-decoration:none;transition:transform .06s,box-shadow .06s}
.btn:active{transform:translateY(3px);box-shadow:0 1px 0 var(--red-d)}
.btn[disabled]{opacity:.5;cursor:default}
.btn.navy{background:var(--navy);box-shadow:0 4px 0 #11244F}
.btn.ghost{background:#FFFDF7;color:var(--ink);box-shadow:0 0 0 2px #D8C8A6 inset,0 3px 0 #D8C8A6}
.btn.small{padding:11px 14px;font-size:15px;border-radius:10px}
.btn.wide{width:100%}
.err{color:var(--red);font:700 15px/1.3 var(--sans);margin:0;min-height:1.2em}
.muted{color:var(--muted)}
/* An airmail letter: the frame for anything that matters */
.letter{position:relative;background:var(--paper);border-radius:6px;padding:26px 22px;box-shadow:0 1px 0 #fff inset,0 18px 40px -22px rgba(60,40,10,.55)}
.letter:before{content:"";position:absolute;inset:0;border-radius:6px;padding:9px;background:var(--air);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.sheet{background:#FFFDF7;border:1px solid #E6D7B6;border-radius:10px;padding:20px;display:grid;gap:12px;box-shadow:0 12px 28px -20px rgba(60,40,10,.6)}
.sheet h2{font-size:23px}
.toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,calc(100% + 60px));visibility:hidden;background:var(--ink);color:#fff;padding:12px 18px;border-radius:12px;font:700 15px/1.3 var(--sans);z-index:99;transition:transform .25s cubic-bezier(.2,1.3,.4,1);max-width:92vw;text-align:center}
.toast.show{transform:translate(-50%,0);visibility:visible}
.postmark{display:inline-grid;place-items:center;width:84px;height:84px;border-radius:50%;border:3px double currentColor;font:700 11px/1.15 var(--type);text-align:center;letter-spacing:.05em;color:var(--navy);transform:rotate(-14deg);opacity:.85}
.stamp{position:relative;width:74px;height:88px;background:#FFFDF7;padding:6px;flex:none;
 -webkit-mask:radial-gradient(circle 4px at 4px 4px,#0000 98%,#000) -4px -4px/10px 10px;mask:radial-gradient(circle 4px at 4px 4px,#0000 98%,#000) -4px -4px/10px 10px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.2))}
.stamp i{display:grid;place-items:center;width:100%;height:100%;background:linear-gradient(160deg,var(--pine),#1D4A36);color:#F6D9A8;font:700 30px/1 var(--serif);font-style:normal}
.stamp i small{display:block;font:700 9px/1 var(--type);letter-spacing:.12em;margin-top:2px}
.demobar{background:var(--navy);color:#fff;font:600 15px/1.35 var(--sans);padding:10px 16px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:center;text-align:center}
.demobar a{color:#fff;font-weight:800}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

const HELPERS = `
function $(s,r){return (r||document).querySelector(s);}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e;}
function toast(m,ms){var t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove("show");},ms||2200);}
function api(u,b,h,method){return fetch(u,{method:method||"POST",headers:Object.assign({"content-type":"application/json"},h||{}),body:b===undefined?undefined:JSON.stringify(b)}).then(function(r){return r.json().then(function(j){if(!r.ok){var e=new Error(j.error||"That didn't work. Try again.");e.status=r.status;throw e;}return j;});});}
function stream(url,h,on,st){var stop=false;function go(){fetch(url,{headers:h||{}}).then(function(res){if(!res.ok||!res.body){if(res.status===403||res.status===404){stop=true;on("denied",{status:res.status});}throw 0;}st&&st(true);var rd=res.body.getReader(),dec=new TextDecoder(),buf="";function pump(){return rd.read().then(function(x){if(x.done)throw 0;buf+=dec.decode(x.value,{stream:true});var parts=buf.split("\\n\\n");buf=parts.pop();parts.forEach(function(p){var ev="message",d="";p.split("\\n").forEach(function(l){if(l.indexOf("event: ")===0)ev=l.slice(7);else if(l.indexOf("data: ")===0)d+=l.slice(6);});if(d){try{on(ev,JSON.parse(d));}catch(e){console.log(e);}}});return pump();});}return pump();}).catch(function(){st&&st(false);if(!stop)setTimeout(go,2000);});}go();}
function copy(t,m){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){toast(m||"Copied");},function(){prompt("Copy this:",t);});}
var AC=null;function audio(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();}catch(e){}return AC;}
function rip(){var a=audio();if(!a)return;var n=a.sampleRate*.45,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*(Math.random()<.3?1:.3)*(1-i/n);var s=a.createBufferSource();s.buffer=b;var f=a.createBiquadFilter();f.type="highpass";f.frequency.value=1800;var g=a.createGain();g.gain.value=.35;s.connect(f);f.connect(g);g.connect(a.destination);s.start();}
function chime(){var a=audio();if(!a)return;[784,988,1175,1568].forEach(function(fr,i){var o=a.createOscillator(),g=a.createGain(),t=a.currentTime+.25+i*.1;o.type="sine";o.frequency.value=fr;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+1.1);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+1.2);});}
function thunk(){var a=audio();if(!a)return;var o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(160,a.currentTime);o.frequency.exponentialRampToValueAtTime(60,a.currentTime+.12);g.gain.setValueAtTime(.3,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.18);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.2);}
function buzz(p){try{navigator.vibrate&&navigator.vibrate(p);}catch(e){}}
`;

function shell(o: { title: string; body: string; script?: string; nonce: string; css?: string; desc?: string }) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#F3E7CC"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><title>${esc(o.title)}</title><meta name="description" content="${esc(o.desc || "Secret Santa, sent by airmail. Everyone gets their own sealed envelope link. No accounts.")}"><style>${CSS}${o.css || ""}</style></head><body>${o.body}<div class="toast" id="toast" role="status" aria-live="polite"></div>${o.script ? `<script nonce="${o.nonce}">${HELPERS}${o.script}</script>` : ""}</body></html>`;
}

const LOGO = `<a class="logo" href="/" aria-label="Felix home">${MARK(36, "lg")}<span>Felix</span></a>`;

export function messagePage(nonce: string, title: string, text: string) {
  return shell({ title, nonce, body: `<header class="top">${LOGO}</header><main style="max-width:520px;margin:8vh auto;padding:0 20px"><div class="letter" style="display:grid;gap:14px"><h1 style="font-size:32px">${esc(title)}</h1><p class="muted" style="margin:0">${esc(text)}</p><a class="btn" href="/" style="justify-self:start">Start a Secret Santa</a></div></main>` });
}

/* The envelope: used big on the envelope page and as the landing hero */
const ENV_CSS = `
.env{--w:min(88vw,440px);position:relative;width:var(--w);height:calc(var(--w)*.64);margin:0 auto;perspective:1400px}
.env .back{position:absolute;inset:0;background:linear-gradient(170deg,#ECD4A6,var(--kraft) 60%,#D9B781);border-radius:8px;box-shadow:0 30px 50px -28px rgba(70,45,10,.75)}
.env .letterin{position:absolute;left:6%;right:6%;top:6%;height:86%;background:var(--paper);border-radius:4px;transition:transform 1s cubic-bezier(.3,1.2,.4,1) .55s,opacity .2s .45s;z-index:1;box-shadow:0 2px 8px rgba(0,0,0,.12);overflow:hidden;opacity:0}
.env .letterin:before{content:"";position:absolute;left:0;right:0;top:0;height:8px;background:var(--air)}
.env .front{position:absolute;inset:0;z-index:2;pointer-events:none;border-radius:0 0 8px 8px;background:linear-gradient(175deg,#EFD9AF,var(--kraft) 55%,#D6B47C);clip-path:polygon(0 30%,50% 64%,100% 30%,100% 100%,0 100%);filter:drop-shadow(0 -1px 0 rgba(120,80,30,.25))}
.env .front:after{content:"";position:absolute;inset:0;background:linear-gradient(to top right,transparent 49.6%,rgba(120,80,30,.22) 50%,transparent 50.4%) left bottom/50% 70% no-repeat,linear-gradient(to top left,transparent 49.6%,rgba(120,80,30,.22) 50%,transparent 50.4%) right bottom/50% 70% no-repeat}
.env .addr{position:absolute;left:8%;bottom:9%;z-index:3;display:grid;gap:2px;pointer-events:none}
.env .addr small{font:700 11px/1 var(--type);letter-spacing:.12em;color:#6B5330}
.env .addr b{font:400 clamp(30px,9vw,46px)/1.05 var(--hand);color:var(--ink);font-weight:400}
.env .flap{position:absolute;left:0;right:0;top:0;height:60%;z-index:4;transform-origin:top;transition:transform .7s cubic-bezier(.5,0,.3,1) .15s,z-index 0s .5s;transform-style:preserve-3d}
.env .flap:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#F4E1BB,#D9B880);clip-path:polygon(0 0,100% 0,50% 100%);border-radius:8px 8px 0 0}
.env .flap:after{content:"";position:absolute;inset:0;background:linear-gradient(to bottom left,transparent 49.6%,rgba(110,70,20,.28) 50%,transparent 50.6%) left/50% 100% no-repeat,linear-gradient(to bottom right,transparent 49.6%,rgba(110,70,20,.28) 50%,transparent 50.6%) right/50% 100% no-repeat}
.env .seal{position:absolute;left:50%;top:60%;width:clamp(78px,22vw,100px);height:clamp(78px,22vw,100px);transform:translate(-50%,-50%);z-index:5;border:0;border-radius:50%;cursor:pointer;background:none;padding:0;transition:transform .35s,opacity .35s;filter:drop-shadow(0 4px 2px rgba(80,10,20,.35))}
.env .seal svg{width:100%;height:100%;display:block}
 background:radial-gradient(circle at 38% 32%,#D93A52,var(--red) 52%,var(--red-d));color:#F6D9A8;font:700 clamp(28px,8vw,38px)/1 var(--serif);box-shadow:0 4px 0 rgba(0,0,0,.18),inset 0 0 0 5px rgba(255,255,255,.08),inset 0 0 0 7px rgba(0,0,0,.12);transition:transform .35s,opacity .35s}
.env .seal:hover{transform:translate(-50%,-50%) scale(1.05)}
.env .seal:after{content:"";position:absolute;inset:4px;border-radius:50%;box-shadow:0 0 0 2px rgba(179,18,43,.35);animation:ring 2s ease-out infinite}
@keyframes ring{from{transform:scale(.9);opacity:1}to{transform:scale(1.35);opacity:0}}
.env .stampc{position:absolute;right:4%;top:7%;z-index:6;transition:opacity .3s;transform:rotate(4deg)}
.env .pm{position:absolute;right:calc(4% + 44px);top:20%;z-index:6;transition:opacity .3s;color:var(--navy)}
.env .stampc .stamp{width:62px;height:74px}
.env .pm .postmark{width:66px;height:66px;font-size:9px;background:rgba(251,244,228,.0)}
.env.open .seal{transform:translate(-50%,-50%) scale(1.4) rotate(-20deg);opacity:0;pointer-events:none}
.env.open .seal:after{display:none}
.env.open .flap{transform:rotateX(180deg);z-index:0}
.env.open .letterin{transform:translateY(-52%);opacity:1}
.env.open .stampc,.env.open .pm{opacity:0}
.tapnote{text-align:center;font:700 14px/1.2 var(--type);letter-spacing:.06em;color:var(--muted);margin:14px 0 0}
`;

const envelope = (to: string, pm: string) => `<div class="env" id="env">
 <div class="back"></div>
 <div class="letterin" id="letterin"></div>
 <div class="front"></div>
 <div class="addr"><small>PRIVATE · FOR</small><b id="envto">${esc(to)}</b></div>
 <div class="stampc"><div class="stamp"><i>F<small>NORTH POLE</small></i></div></div>
 <div class="pm"><span class="postmark">${pm}</span></div>
 <div class="flap"></div>
 <button class="seal" id="seal" type="button" aria-label="Break the seal and open">${MARK(96, "es")}</button>
</div>`;

/* ---------------- landing + organizer form ---------------- */
export function landingPage(nonce: string) {
  const css = `${ENV_CSS}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px 60px;display:grid;gap:34px}
@media(min-width:920px){.wrap{grid-template-columns:1fr 470px;align-items:start;gap:56px;padding-top:24px}.herocol{position:sticky;top:30px}}
.herocol{display:grid;gap:22px}
.demo{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}
.demo span{font:600 15px/1.35 var(--sans);color:var(--muted);max-width:22em}
.herocol .env{margin-top:clamp(40px,10vw,80px)}
h1.hero{font-size:clamp(42px,10vw,74px);line-height:.98;letter-spacing:-.025em}
.lede{font-size:20px;margin:0;max-width:30em;color:#3C3A34}
.sample{padding:18px 16px 0;text-align:center}
.sample .l1{font:700 10px/1.2 var(--type);letter-spacing:.1em;color:var(--muted)}
.sample .l2{font:400 clamp(28px,8vw,40px)/1.1 var(--hand);margin-top:6px}
.facts{display:flex;flex-wrap:wrap;gap:8px 18px;font:700 13px/1.3 var(--type);letter-spacing:.03em;color:var(--muted);margin:0;padding:0;list-style:none}
.facts li:before{content:"✉ ";color:var(--red)}
form.letter{display:grid;gap:18px}
.fld{display:grid;gap:6px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{display:inline-flex;align-items:center;gap:6px;background:#FFFDF7;border:2px solid #D8C8A6;border-radius:999px;padding:6px 6px 6px 14px;font:600 17px/1.2 var(--serif);animation:pop .3s cubic-bezier(.2,1.6,.4,1)}
.chip button{border:0;background:#EFE3C8;color:var(--ink);width:26px;height:26px;border-radius:50%;cursor:pointer;font:700 15px/1 var(--sans)}
@keyframes pop{from{transform:scale(.6);opacity:0}}
.addrow{display:flex;gap:8px}
.addrow .inp{flex:1}
.count{font:700 13px/1.2 var(--type);color:var(--muted)}
.rules{display:grid;gap:8px}
.rule{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font:600 16px/1.3 var(--serif);background:#FFFDF7;border:1px dashed #CDB98F;border-radius:10px;padding:8px 10px}
.rule select{font:600 16px var(--serif);padding:8px;border-radius:8px;border:2px solid #D8C8A6;background:#fff;color:var(--ink);max-width:40%}
.rule .x{margin-left:auto;border:0;background:none;color:var(--red);font:700 14px var(--sans);cursor:pointer}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
details summary{cursor:pointer;font:700 15px/1.3 var(--sans);color:var(--navy)}
details[open] summary{margin-bottom:10px}
`;
  const body = `<header class="top">${LOGO}<span class="lbl">SECRET SANTA BY AIRMAIL</span></header>
<main class="wrap">
 <section class="herocol">
  <h1 class="hero">Secret Santa, sent by airmail.</h1>
  <p class="lede">Type everyone's names. Felix draws in secret and gives each person their own sealed envelope link. Nobody else can see who they got, not even you.</p>
  <div class="demo"><button class="btn navy" type="button" id="demo">Try it in one minute</button><span>No names needed. Five pretend friends play along with you, live.</span></div>
  <div>${envelope("Sam", "FELIX<br>DEC 2026<br>✶")}<p class="tapnote" id="tapnote">Tap the seal to see what's inside</p></div>
  <ul class="facts"><li>No accounts or emails</li><li>See live who's opened theirs</li><li>Wishlists &amp; anonymous questions</li><li>Couples can't draw each other</li></ul>
 </section>

 <form class="letter" id="f" novalidate aria-label="Start a Secret Santa">
  <h2 style="font-size:30px">Start your Secret Santa</h2>
  <div class="fld"><label class="lbl" for="title">GROUP NAME</label><input class="inp" id="title" maxlength="40" placeholder="Family Christmas 2026"></div>
  <div class="fld"><label class="lbl" for="nm">WHO'S PLAYING? <span id="count" class="count"></span></label>
   <div class="chips" id="chips"></div>
   <div class="addrow"><input class="inp" id="nm" maxlength="24" placeholder="Type a name, press Enter" autocomplete="off" enterkeyhint="done"><button class="btn navy small" type="button" id="add">Add</button></div>
   <span class="muted" style="font-size:15px">Playing too? Add yourself. You'll get an envelope like everyone else.</span></div>
  <details id="rulebox"><summary>Couples or housemates who shouldn't draw each other?</summary>
   <div class="rules" id="rules"></div>
   <button class="btn ghost small" type="button" id="addrule">+ Add a rule</button></details>
  <div class="two"><div class="fld"><label class="lbl" for="budget">BUDGET</label><input class="inp" id="budget" maxlength="24" placeholder="e.g. $25"></div>
   <div class="fld"><label class="lbl" for="date">EXCHANGE DAY</label><input class="inp" id="date" maxlength="40" placeholder="Dec 24, at our place"></div></div>
  <div class="fld"><label class="lbl" for="note">A NOTE ON EVERY LETTER (OPTIONAL)</label><textarea class="inp" id="note" maxlength="240" placeholder="Something homemade counts double."></textarea></div>
  <p class="err" id="err" role="alert"></p>
  <button class="btn wide" type="submit" id="go" style="font-size:20px;padding:19px">Draw names &amp; seal the envelopes</button>
 </form>
</main>
<footer class="muted" style="text-align:center;font:600 14px/1.4 var(--sans);padding:0 20px 34px">Built on Netlify Server for Netlify Unwrapped. Felix never shows who drew whom to anyone but the Santa.</footer>`;
  const script = `
var names=[],rules=[];
$("#letterin").innerHTML='<div class="sample"><div class="l1">YOU ARE THE SECRET SANTA FOR</div><div class="l2">Alex</div></div>';
$("#seal").addEventListener("click",function(){audio();rip();chime();$("#env").classList.add("open");$("#tapnote").textContent="That's how your friends will open theirs.";buzz(30);setTimeout(function(){$("#env").classList.remove("open");$("#tapnote").textContent="Tap the seal to see what's inside";},4200);});
function paint(){var c=$("#chips");c.textContent="";names.forEach(function(n,i){var s=el("span","chip");s.appendChild(document.createTextNode(n));var x=el("button","","×");x.type="button";x.setAttribute("aria-label","Remove "+n);x.onclick=function(){names.splice(i,1);rules=rules.filter(function(r){return r[0]!==n&&r[1]!==n;});paint();};s.appendChild(x);c.appendChild(s);});
 $("#count").textContent=names.length?"· "+names.length+(names.length===1?" person":" people"):"";paintRules();}
function addNames(v){v.split(/[\\n,;]+/).map(function(s){return s.trim().replace(/\\s+/g," ");}).filter(Boolean).forEach(function(n){n=n.slice(0,24);if(names.some(function(x){return x.toLowerCase()===n.toLowerCase();})){toast(n+" is already on the list");return;}if(names.length>=50){toast("50 people max");return;}names.push(n);});paint();}
$("#nm").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();addNames(this.value);this.value="";}});
$("#nm").addEventListener("paste",function(e){var t=(e.clipboardData||window.clipboardData).getData("text");if(/[\\n,;]/.test(t)){e.preventDefault();addNames(t);}});
$("#add").addEventListener("click",function(){addNames($("#nm").value);$("#nm").value="";$("#nm").focus();});
function opts(sel){return names.map(function(n){return '<option'+(n===sel?' selected':'')+'></option>';}).join("");}
function paintRules(){var box=$("#rules");box.textContent="";rules.forEach(function(r,i){var d=el("div","rule");var a=el("select"),b=el("select");[a,b].forEach(function(s,k){names.forEach(function(n){var o=el("option","",n);o.value=n;if(n===r[k])o.selected=true;s.appendChild(o);});s.onchange=function(){r[k]=s.value;};s.setAttribute("aria-label",k?"Second person":"First person");});
 d.appendChild(a);d.appendChild(document.createTextNode("and"));d.appendChild(b);d.appendChild(document.createTextNode("won't draw each other"));var x=el("button","x","Remove");x.type="button";x.onclick=function(){rules.splice(i,1);paintRules();};d.appendChild(x);box.appendChild(d);});}
$("#addrule").addEventListener("click",function(){if(names.length<2){toast("Add names first");return;}rules.push([names[0],names[1]]);paintRules();});
$("#demo").addEventListener("click",function(){var b=this;b.disabled=true;b.textContent="Setting it up…";audio();
 api("/api/demo",{}).then(function(r){try{localStorage.setItem("felix:"+r.id,r.key);localStorage.setItem("felix:demo:"+r.token,r.id);localStorage.setItem("felix:demoe:"+r.id,r.token);}catch(x){}location.href="/e/"+r.token;})
 .catch(function(x){toast(x.message);b.disabled=false;b.textContent="Try it in one minute";});});
$("#f").addEventListener("submit",function(e){e.preventDefault();var err=$("#err"),go=$("#go");err.textContent="";
 if($("#nm").value.trim()){addNames($("#nm").value);$("#nm").value="";}
 if(names.length<3){err.textContent="Add at least 3 names.";$("#nm").focus();return;}
 go.disabled=true;go.textContent="Drawing names…";
 api("/api/groups",{title:$("#title").value.trim()||"Secret Santa",names:names,rules:rules,budget:$("#budget").value.trim(),date:$("#date").value.trim(),note:$("#note").value.trim()}).then(function(r){
  try{localStorage.setItem("felix:"+r.id,r.key);}catch(x){}location.href="/o/"+r.id+"#k="+r.key;
 }).catch(function(x){err.textContent=x.message;go.disabled=false;go.textContent="Draw names & seal the envelopes";});});
`;
  return shell({ title: "Felix: Secret Santa, sent by airmail", body, script, nonce, css });
}

/* ---------------- organizer: live board ---------------- */
export function organizerPage(nonce: string, id: string) {
  const css = `
.wrap{max-width:720px;margin:0 auto;padding:0 18px 60px;display:grid;gap:20px}
.meta{display:flex;flex-wrap:wrap;gap:6px 18px;font:700 13px/1.3 var(--type);letter-spacing:.03em;color:var(--muted)}
.prog{display:grid;gap:8px}
.track{height:14px;border-radius:7px;background:#EADBB9;overflow:hidden}
.track i{display:block;height:100%;width:0;background:var(--air);transition:width .8s cubic-bezier(.3,1.2,.4,1)}
.rows{display:grid;gap:10px}
.row{display:grid;grid-template-columns:auto 1fr auto auto;align-items:center;gap:12px;background:#FFFDF7;border:1px solid #E6D7B6;border-radius:12px;padding:12px;position:relative;overflow:hidden}
.mini{width:52px;height:36px;border-radius:4px;background:linear-gradient(170deg,#ECD4A6,var(--kraft));position:relative;box-shadow:0 2px 4px rgba(70,45,10,.25)}
.mini:before{content:"";position:absolute;inset:0;background:linear-gradient(to bottom right,transparent 49%,rgba(120,80,30,.35) 50%,transparent 51%) left/50% 100% no-repeat,linear-gradient(to bottom left,transparent 49%,rgba(120,80,30,.35) 50%,transparent 51%) right/50% 100% no-repeat}
.mini:after{content:"";position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:var(--red)}
.row.opened .mini{background:linear-gradient(170deg,#F3E3C3,#E8D3A8)}
.row.opened .mini:after{background:transparent;border:2px solid var(--pine);width:12px;height:12px}
.who b{font:700 21px/1.2 var(--serif);display:block}
.who span{font:700 12px/1.3 var(--type);letter-spacing:.04em;color:var(--muted)}
.row .acts{display:flex;gap:6px}
.pmk{width:58px;height:58px;border-radius:50%;border:3px double var(--pine);color:var(--pine);display:grid;place-items:center;font:700 10px/1.1 var(--type);text-align:center;transform:rotate(-16deg);opacity:.8;pointer-events:none}
.pmk.new{animation:stampin .45s cubic-bezier(.2,1.5,.4,1)}
@keyframes stampin{from{transform:rotate(-16deg) scale(2.2);opacity:0}}
@media(max-width:520px){.row{grid-template-columns:auto 1fr auto}.row .acts{grid-column:1/-1}.row .acts .btn{flex:1}}
.keep{display:grid;gap:10px}
`;
  const body = `<div class="demobar" id="demobar" hidden><span>Demo · watch the pretend friends open their envelopes</span><a id="envlink" href="#">← Back to my envelope</a></div>
<header class="top">${LOGO}<span class="lbl" id="live"></span></header>
<main class="wrap" id="app" hidden>
 <div style="display:grid;gap:10px"><span class="lbl">ORGANIZER · ONLY YOU SEE THIS PAGE</span><h1 id="title" style="font-size:clamp(34px,9vw,52px)"></h1><div class="meta" id="meta"></div></div>
 <section class="letter" style="display:grid;gap:14px">
  <h2 style="font-size:24px" id="ph"></h2>
  <div class="prog"><div class="track"><i id="bar"></i></div><span class="muted" id="pnote" style="font-size:16px"></span></div>
  <p style="margin:0">Send each person <b>their own</b> link. Don't open other people's envelopes, or you'll know who they drew.</p>
  <div class="rows" id="rows"></div>
 </section>
 <section class="sheet keep"><h2>Keep this page</h2><p class="muted" style="margin:0">This is your organizer link. Bookmark it or copy it somewhere safe to come back to the envelopes.</p><button class="btn ghost small" id="mine" type="button" style="justify-self:start">Copy my organizer link</button></section>
</main>
<main class="wrap" id="denied" hidden style="margin-top:8vh"><div class="letter" style="display:grid;gap:12px"><h1 style="font-size:30px">This is the organizer's page</h1><p class="muted" style="margin:0">Open it from the organizer link. If you're playing, open your own envelope link instead.</p></div></main>`;
  const script = `
var ID=${JSON.stringify(id)},KEY=(location.hash.match(/k=([A-Za-z0-9_-]+)/)||[])[1]||"",S=null,stamped={},first=true;
try{if(KEY)localStorage.setItem("felix:"+ID,KEY);else KEY=localStorage.getItem("felix:"+ID)||"";}catch(e){}
try{var DE=localStorage.getItem("felix:demoe:"+ID);if(DE){$("#demobar").hidden=false;$("#envlink").href="/e/"+DE;}}catch(e){}
if(!KEY){$("#denied").hidden=false;}else{
 stream("/api/groups/"+ID+"/events",{"x-key":KEY},function(ev,d){
  if(ev==="denied"){$("#denied").hidden=false;$("#app").hidden=true;return;}
  if(ev==="state"){S=d;paint();first=false;}
  if(ev==="opened"){toast("✉ "+d.name+" just opened their envelope");thunk();buzz(30);}
 },function(on){var l=$("#live");l.textContent=on?"● LIVE":"RECONNECTING";l.style.color=on?"var(--pine)":"var(--muted)";});}
function link(p){return location.origin+"/e/"+p.token;}
function paint(){
 $("#app").hidden=false;$("#title").textContent=S.title;
 var m=$("#meta");m.textContent="";[S.budget&&"BUDGET "+S.budget,S.date&&"EXCHANGE "+S.date,S.people.length+" PEOPLE",S.rules.length&&(S.rules.length+(S.rules.length===1?" RULE":" RULES"))].filter(Boolean).forEach(function(t){m.appendChild(el("span","",t));});
 var n=S.people.length,o=S.people.filter(function(p){return p.opened;}).length;
 $("#ph").textContent=o===n?"Every envelope is open 🎉":o+" of "+n+" envelopes opened";
 $("#bar").style.width=(o/n*100)+"%";
 $("#pnote").textContent=o===n?"Everyone knows who they're shopping for.":"This updates live as people open their links.";
 var rows=$("#rows");rows.textContent="";
 S.people.forEach(function(p){var r=el("div","row"+(p.opened?" opened":""));r.appendChild(el("div","mini"));
  var w=el("div","who");w.appendChild(el("b","",p.name));w.appendChild(el("span","",p.opened?"OPENED"+(p.wished?" · WISHLIST WRITTEN":""):"SEALED · NOT OPENED YET"));r.appendChild(w);
  if(p.opened){var pm=el("div","pmk"+(!first&&!stamped[p.id]?" new":""));pm.innerHTML="OPENED<br>✓";r.appendChild(pm);stamped[p.id]=1;}
  var a=el("div","acts");var wa=el("button","btn small","WhatsApp");wa.type="button";wa.onclick=function(){window.open("https://wa.me/?text="+encodeURIComponent("Hi "+p.name+"! Your Secret Santa envelope for "+S.title+" is here. It's just for you, so don't share it:\\n"+link(p)),"_blank","noopener");};
  var cp=el("button","btn ghost small","Copy link");cp.type="button";cp.onclick=function(){copy(link(p),p.name+"'s link copied");};a.appendChild(wa);a.appendChild(cp);r.appendChild(a);rows.appendChild(r);});
}
$("#mine").addEventListener("click",function(){copy(location.origin+"/o/"+ID+"#k="+KEY,"Organizer link copied");});
`;
  return shell({ title: "Organizer · Felix", body, script, nonce, css });
}

/* ---------------- the envelope ---------------- */
export function envelopePage(nonce: string, token: string, name: string, title: string) {
  const css = `${ENV_CSS}
.wrap{max-width:620px;margin:0 auto;padding:0 18px 60px;display:grid;gap:22px}
.stage{padding:4vh 0 0;display:grid;gap:8px;justify-items:center}
.stage h1{font-size:clamp(28px,7.4vw,40px);text-align:center}
.reveal{display:grid;gap:12px;text-align:center}
.reveal .l1{font:700 13px/1.3 var(--type);letter-spacing:.1em;color:var(--muted)}
.reveal .name{font:400 clamp(56px,17vw,104px)/1.05 var(--hand);color:var(--ink);word-break:break-word;padding:0 6px}
.reveal .name.write{animation:write 1.6s cubic-bezier(.4,0,.2,1) both}
@keyframes write{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
.terms{display:flex;justify-content:center;flex-wrap:wrap;gap:8px 20px;font:700 14px/1.3 var(--type);letter-spacing:.03em}
.terms span{background:#FFF7E6;border:1px dashed #CDB98F;border-radius:8px;padding:6px 10px}
.note{font-style:italic;color:#3C3A34;margin:0}
.wish{white-space:pre-wrap;font:19px/1.5 var(--serif);margin:0;background:#FFF9EC;border-left:4px solid var(--gold);padding:12px 14px;border-radius:0 8px 8px 0}
.thread{display:grid;gap:8px}
.bub{max-width:85%;padding:10px 14px;border-radius:14px;font:17px/1.4 var(--serif);white-space:pre-wrap;word-break:break-word}
.bub.me{justify-self:end;background:var(--navy);color:#fff;border-bottom-right-radius:4px}
.bub.them{justify-self:start;background:#F1E6CD;border-bottom-left-radius:4px}
.bub small{display:block;font:700 11px/1.2 var(--type);letter-spacing:.05em;opacity:.7;margin-bottom:2px}
.sendrow{display:flex;gap:8px;align-items:flex-end}
.sendrow textarea{min-height:52px;flex:1}
.flakes{position:fixed;inset:0;pointer-events:none;z-index:50}
.saved{font:700 13px/1.2 var(--type);color:var(--pine);min-height:1em}
`;
  const body = `<header class="top">${LOGO}<span class="lbl">${esc(title.toUpperCase())}</span></header>
<div class="demobar" id="demobar" hidden><span>Demo · five pretend friends are playing along</span><a id="orglink" href="#">See the organizer's view →</a></div>
<main class="wrap">
 <section class="stage" id="stage">
  <h1 id="hello">${name === "You" ? "You've got mail." : esc(name) + ", you've got mail."}</h1>
  <p class="muted" id="sub" style="margin:0 0 18px;text-align:center">Make sure nobody's looking over your shoulder.</p>
  ${envelope(name, "FELIX<br>SECRET<br>SANTA")}
  <p class="tapnote" id="tapnote">Tap the wax seal to open</p>
 </section>
 <section class="letter reveal" id="reveal" hidden aria-live="polite">
  <span class="l1"><span id="dear">DEAR <span id="rme"></span>, </span>YOU ARE THE SECRET SANTA FOR</span>
  <div class="name" id="giftee"></div>
  <div class="terms" id="terms"></div>
  <p class="note" id="gnote" hidden></p>
  <p class="muted" style="margin:0;font-size:15px">Keep it secret. Only you can see this.</p>
  <p class="lbl" id="opcount" style="margin:0"></p>
 </section>
 <section class="sheet" id="theirwish" hidden><h2 id="twh"></h2><div id="twbody"></div></section>
 <section class="sheet" id="askbox" hidden><h2 id="askh"></h2><p class="muted" style="margin:0;font-size:16px" id="askp"></p><div class="thread" id="ask"></div>
  <form class="sendrow" id="askf"><textarea class="inp" id="askt" maxlength="240" placeholder="Do you prefer tea or coffee?" aria-label="Your anonymous question"></textarea><button class="btn navy small" type="submit">Send</button></form><p class="err" id="askerr"></p></section>
 <section class="sheet" id="mywish" hidden><h2>Your wishlist</h2><p class="muted" style="margin:0;font-size:16px">Your Secret Santa sees this as you type. Ideas, sizes, things you'd never buy yourself.</p>
  <textarea class="inp" id="wisht" maxlength="400" placeholder="Size M · loves anything with lemons · no more mugs please"></textarea><span class="saved" id="saved"></span></section>
 <section class="sheet" id="fromsanta" hidden><h2>From your Secret Santa</h2><p class="muted" style="margin:0;font-size:16px">You can't see who they are, and that's the fun. Reply here and only they'll see it.</p><div class="thread" id="fs"></div>
  <form class="sendrow" id="replyf"><textarea class="inp" id="replyt" maxlength="240" placeholder="Write back" aria-label="Your reply"></textarea><button class="btn navy small" type="submit">Reply</button></form><p class="err" id="replyerr"></p></section>
</main>
<canvas class="flakes" id="fl" aria-hidden="true"></canvas>`;
  const script = `
var T=${JSON.stringify(token)},S=null,opening=false,wtimer=0,typing=false,lettered=false;
var base="/api/e/"+T;
try{var DG=localStorage.getItem("felix:demo:"+T);if(DG){var DK=localStorage.getItem("felix:"+DG);$("#demobar").hidden=false;$("#orglink").href="/o/"+DG+"#k="+DK;}}catch(e){}
stream(base+"/events",{},function(ev,d){
 if(ev==="denied"){location.reload();return;}
 if(ev==="state"){var was=S;S=d;paint(was);}
 if(ev==="note"){toast(d.from==="santa"?"✉ New note from your Secret Santa":"✉ "+(S&&S.giftee?S.giftee.name:"They")+" wrote back");buzz(30);}
});
function paint(was){
 $("#rme").textContent=S.me.name.toUpperCase();$("#dear").hidden=S.me.name==="You";
 $("#opcount").textContent="● "+S.opened+" OF "+S.count+" HAVE OPENED THEIR ENVELOPES";
 if(S.me.opened&&!opening){showLetter(!was);}
 if(S.giftee){$("#giftee").textContent=S.giftee.name;
  $("#twh").textContent=S.giftee.name+"'s wishlist";var tb=$("#twbody");tb.textContent="";
  if(S.giftee.wish){tb.appendChild(el("p","wish",S.giftee.wish));}else{tb.appendChild(el("p","muted",S.giftee.name+" hasn't written one yet. It shows up here the moment they do. You can also ask them something below."));tb.lastChild.style.margin="0";}
  $("#askh").textContent="Ask "+S.giftee.name+" something";$("#askp").textContent="Anonymously. They'll only see \\"your Secret Santa\\".";
  thread($("#ask"),S.asSanta,"santa","You",S.giftee.name);}
 var tm=$("#terms");tm.textContent="";[S.budget&&"Budget: "+S.budget,S.date&&"Exchange: "+S.date].filter(Boolean).forEach(function(t){tm.appendChild(el("span","",t));});
 var gn=$("#gnote");gn.hidden=!S.note;gn.textContent=S.note?"“"+S.note+"”":"";
 if(!typing&&document.activeElement!==$("#wisht"))$("#wisht").value=S.me.wish||"";
 $("#fromsanta").hidden=!S.me.opened||!S.fromSanta.length;thread($("#fs"),S.fromSanta,"giftee","You","Your Secret Santa");
}
function thread(box,msgs,mine,meL,themL){box.textContent="";msgs.forEach(function(m){var b=el("div","bub "+(m.by===mine?"me":"them"));b.appendChild(el("small","",m.by===mine?meL:themL));b.appendChild(document.createTextNode(m.text));box.appendChild(b);});}
function showLetter(instant){if(lettered)return;lettered=true;$("#env").classList.add("open");$("#stage").hidden=true;["#reveal","#theirwish","#askbox","#mywish"].forEach(function(s){$(s).hidden=false;});
 var n=$("#giftee");if(!instant){n.classList.remove("write");void n.offsetWidth;n.classList.add("write");}}
$("#seal").addEventListener("click",function(){if(opening)return;opening=true;audio();rip();buzz([20,40,60]);$("#env").classList.add("open");$("#tapnote").textContent="";$("#sub").textContent="";
 api(base+"/open",{}).then(function(d){S=d;setTimeout(function(){chime();flakes();$("#stage").hidden=true;paint(null);showLetter(false);opening=false;window.scrollTo({top:0,behavior:"smooth"});},1500);}).catch(function(x){opening=false;$("#env").classList.remove("open");toast(x.message);});});
$("#wisht").addEventListener("input",function(){typing=true;$("#saved").textContent="Saving…";clearTimeout(wtimer);var v=this.value;wtimer=setTimeout(function(){api(base+"/wish",{text:v}).then(function(){typing=false;$("#saved").textContent="Saved. Your Santa can see it.";}).catch(function(x){typing=false;$("#saved").textContent="";toast(x.message);});},700);});
function sender(form,ta,act,err){$(form).addEventListener("submit",function(e){e.preventDefault();var t=$(ta).value.trim();$(err).textContent="";if(!t)return;api(base+"/"+act,{text:t}).then(function(){$(ta).value="";}).catch(function(x){$(err).textContent=x.message;});});}
sender("#askf","#askt","ask","#askerr");sender("#replyf","#replyt","reply","#replyerr");
function flakes(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var cv=$("#fl"),x=cv.getContext("2d");cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;x.scale(devicePixelRatio,devicePixelRatio);
 var cols=["#B3122B","#1F3A7A","#E2A33A","#2E6B4F","#fff"],P=[];for(var i=0;i<90;i++)P.push({x:Math.random()*innerWidth,y:-20-Math.random()*innerHeight*.6,w:6+Math.random()*8,h:3+Math.random()*4,r:Math.random()*6,vr:(Math.random()-.5)*.2,vy:1.4+Math.random()*2.4,c:cols[i%5]});
 var t0=performance.now();(function f(n){var dt=n-t0;x.clearRect(0,0,innerWidth,innerHeight);P.forEach(function(p){p.y+=p.vy;p.x+=Math.sin((n+p.r*400)/500);p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.globalAlpha=Math.max(0,1-dt/4200);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore();});if(dt<4300)requestAnimationFrame(f);else x.clearRect(0,0,innerWidth,innerHeight);})(t0);}
`;
  return shell({ title: name === "You" ? "You've got mail" : name + ", you've got mail", body, script, nonce, css, desc: "Your Secret Santa envelope. Open it when nobody's looking." });
}
