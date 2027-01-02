const $=(s,r=document)=>r.querySelector(s),by=id=>MEN.find(m=>m.id===id);
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;

// every god's symbol, and the little ones for the headings. All drawn on a 48 by 48 square.
const I={zeus:"M27 4L12 27h10l-4 17 18-25H25z",hades:"M24 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM24 21v23M24 34h8M24 42h6",ares:"M24 2v44M20 9l4-7 4 7M24 38a12 12 0 1 0 0-24 12 12 0 0 0 0 24zM24 30a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",poseidon:"M24 45V7M12 8v8c0 8 5 11 12 11s12-3 12-11V8M20 12l4-7 4 7M9 13l3-6 3 6M33 13l3-6 3 6",
hephaestus:"M12 8h20l6 6-6 6H12zM21 20h6v24h-6z",thanatos:"M24 13v24M24 18C16 6 6 7 5 12c1 9 8 14 19 13M24 18c8-12 18-11 19-6-1 9-8 14-19 13M24 26c-6 2-11 6-10 11 4 2 8-2 10-6M24 26c6 2 11 6 10 11-4 2-8-2-10-6M24 13l-5-7M24 13l5-7",prometheus:"M24 4c4 9 13 13 13 25a13 13 0 0 1-26 0c0-7 5-9 6-15 3 2 5 5 5 8 3-5 4-10 2-18zM24 41c-4 0-6-3-6-6 0-4 4-5 6-9 2 4 6 5 6 9 0 3-2 6-6 6z",
hermes:"M24 9v36M24 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM24 13C16 5 8 6 3 8c3 6 11 9 21 7M24 13c8-8 16-7 21-5-3 6-11 9-21 7M24 19c-9 3-9 8 0 11s7 7 0 10M24 19c9 3 9 8 0 11s-7 7 0 10",apollo:"M13 6c-6 11-1 22 5 30h12c6-8 11-19 5-30M11 14h26M20 14v22M24 14v22M28 14v22M15 42h18",dionysus:"M24 16V7M24 10c5-6 10-5 13-1-4 5-9 5-13 1M13 20a4 4 0 1 0 8 0 4 4 0 1 0-8 0M20 20a4 4 0 1 0 8 0 4 4 0 1 0-8 0M27 20a4 4 0 1 0 8 0 4 4 0 1 0-8 0M16.500 27a4 4 0 1 0 8 0 4 4 0 1 0-8 0M23.500 27a4 4 0 1 0 8 0 4 4 0 1 0-8 0M20 34a4 4 0 1 0 8 0 4 4 0 1 0-8 0M22 40.500a2 2 0 1 0 4 0",kronos:"M10 44l9-13M19 31C34 34 43 22 34 5c2 13-4 20-18 22z",
collar:"M14 10a17 17 0 1 0 20 0M14 10l-4-4M34 10l4-4M24 41a4 4 0 1 0 0-1M24 34v3",frost:"M24 4v40M7 14l34 20M41 14L7 34M19 8l5 5 5-5M19 40l5-5 5 5M8 20l7-2-1-7M40 28l-7 2 1 7M40 20l-7-2 1-7M8 28l7 2-1 7",cup:"M12 7h24c0 13-4 19-12 19S12 20 12 7zM12 10H6c0 7 3 10 8 10M36 10h6c0 7-3 10-8 10M24 26v13M15 42c2-3 5-3 9-3s7 0 9 3z",crown:"M7 36L4 15l11 9 9-16 9 16 11-9-3 21zM8 42h32",wheat:"M24 45V12M24 12c-3-3-3-6 0-9 3 3 3 6 0 9M24 20c-6 0-8-3-8-8 5 0 8 3 8 8M24 20c6 0 8-3 8-8-5 0-8 3-8 8M24 29c-6 0-8-3-8-8 5 0 8 3 8 8M24 29c6 0 8-3 8-8-5 0-8 3-8 8M24 38c-6 0-8-3-8-8 5 0 8 3 8 8M24 38c6 0 8-3 8-8-5 0-8 3-8 8",
sun:"M24 33a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM24 3v7M24 38v7M3 24h7M38 24h7M9 9l5 5M34 34l5 5M39 9l-5 5M14 34l-5 5",leaf:"M9 41C10 18 20 7 41 6c1 21-9 32-27 30M9 41L30 18M20 29v-9M26 23h-8",moon:"M32 6a19 19 0 1 0 9 27A16 16 0 0 1 32 6zM38 12v6M35 15h6",bloom:"M24 28a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM24 20c-6-6-4-14 0-16 4 2 6 10 0 16M24 28c-6 6-4 14 0 16 4-2 6-10 0-16M20 24c-6 6-14 4-16 0 2-4 10-6 16 0M28 24c6 6 14 4 16 0-2-4-10-6-16 0",bow:"M22 22C14 10 6 10 5 14v16c1 4 9 4 17-8M26 22c8-12 16-12 17-8v16c-1 4-9 4-17-8M21 19h6v8h-6zM22 27l-6 16M26 27l6 16",seal:"M4 11h40v27H4zM4 12l20 16 20-16M24 33a5 5 0 1 0 0-10 5 5 0 0 0 0 10z"};
const ic=k=>`<svg class="ic" viewBox="0 0 48 48" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const sprig=(()=>{let s='<path d="M126 20C90 27 46 25 8 13" class="st"/>';for(let i=0;i<9;i++){const x=118-i*12.500,y=22.500-Math.pow((i-2)/7,2)*7,l=11-i*.35;for(const d of[-1,1])s+=`<path transform="translate(${x} ${y}) rotate(${180+d*34+4})" d="M0 0C${l*.35} ${-l*.42} ${l*.8} ${-l*.36} ${l*1.300} 0 ${l*.8} ${l*.36} ${l*.35} ${l*.42} 0 0z"/>`}return s+'<path transform="translate(8 13) rotate(197)" d="M0 0c4-4 9-4 13 0-4 4-9 4-13 0z"/>'})();
document.querySelectorAll(".orn").forEach(o=>o.innerHTML=`<svg viewBox="0 0 330 44" aria-hidden="true"><g class="lf">${sprig}</g><g class="lf" transform="matrix(-1 0 0 1 330 0)">${sprig}</g><g transform="translate(147 3) scale(.76)"><path class="mk" d="${I[o.dataset.i]}"/></g></svg>`);
document.querySelectorAll(".four>div,.thread li").forEach(e=>e.insertAdjacentHTML("afterbegin",`<span class="coin">${ic(e.dataset.i)}</span>`));
$(".tri").innerHTML=Array.from({length:14},(_,i)=>{const x=24+i*42.500;return`<path d="M${x-5} 127v15M${x} 127v15M${x+5} 127v15"/>`}).join("");
const TINT={zeus:"#a9c4ff",hades:"#d8d0c0",ares:"#ff6a4a",poseidon:"#58d3ea",hephaestus:"#ff9a4d",thanatos:"#b9aeff",prometheus:"#ffb75a",hermes:"#ffd777",apollo:"#ffe697",dionysus:"#dc8af0",kronos:"#efc05e"};

const god=m=>`<a class="god" href="#${m.id}" style="--c:${TINT[m.id]}"><span class="niche"><img src="img/men/${m.id}.jpg" alt="" loading="lazy" width="800" height="1200"></span><span class="coin">${ic(m.id)}</span><span class="plate"><b>${m.name}</b><i lang="el">${m.gk}</i><span>${m.title}</span></span></a>`;
$(".colonnade").innerHTML=MEN.filter(m=>!m.last).map(god).join("");
$(".deep").innerHTML=god(by("kronos"));
$(".bites").innerHTML=MEN.map(m=>`<li><img src="img/faces/${m.id}.jpg" alt="" loading="lazy"><button data-man="${m.id}">${m.name}</button><span>${m.goose}</span></li>`).join("");
document.addEventListener("click",e=>{const b=e.target.closest("[data-man]");if(b)location.hash=b.dataset.man});

// the gold thread grows as you read down the year
const th=$(".thread");
function vein(){const r=th.getBoundingClientRect();th.style.setProperty("--v",still?1:Math.max(0,Math.min(1,(innerHeight*.72-r.top)/r.height)))}
addEventListener("scroll",vein,{passive:true});addEventListener("resize",vein);vein();

// snow over the steps
(()=>{if(still)return;const c=$("#snow"),x=c.getContext("2d");let w,h,on=true;const F=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*2.1,s:.25+Math.random()*.6,p:Math.random()*6}));
 const size=()=>{const d=Math.min(2,devicePixelRatio||1);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)};size();addEventListener("resize",size);
 function draw(t){if(!on)return;x.clearRect(0,0,w,h);x.fillStyle="#fff";for(const f of F){const y=(f.y*h+t*.03*f.s)%h,px=f.x*w+Math.sin(t*.0006+f.p)*14;x.globalAlpha=.35+f.r*.22;x.beginPath();x.arc(px,y,f.r,0,7);x.fill()}requestAnimationFrame(draw)}
 new IntersectionObserver(e=>{const was=on;on=e[0].isIntersecting;if(on&&!was)requestAnimationFrame(draw)}).observe(c);requestAnimationFrame(draw)})();

const ties=m=>`<ul class="ties">${Object.entries(m.ties).map(([k,v])=>`<li><button data-man="${k}">${by(k).name}</button><br>${v}</li>`).join("")}</ul>`;
// each god's own bit of weather, over his picture
const POWER={zeus:"bolt",hades:"ash",ares:"ember",poseidon:"bubble",hephaestus:"ember",thanatos:"ash",prometheus:"ember",hermes:"mote",apollo:"mote",dionysus:"mote",kronos:"mote"};
let run=0;
function power(id){const me=++run;if(still)return;const c=$("#prof canvas"),x=c.getContext("2d"),k=POWER[id],d=Math.min(2,devicePixelRatio||1),col=TINT[id];let w=0,h=0,next=900,fl=0,B=[];
 const P=Array.from({length:k==="bolt"?0:34},()=>({x:Math.random(),y:Math.random(),r:.8+Math.random()*2.200,s:.4+Math.random(),p:Math.random()*6.300}));
 const t0=performance.now();
 (function draw(n){if(me!==run||!dlg.open)return;requestAnimationFrame(draw);if(c.clientWidth!==w||c.clientHeight!==h){w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d}
  const t=Math.max(0,(n||t0)-t0);x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);x.shadowColor=col;
  if(k==="bolt"){if(t>next){next=t+2600+Math.random()*3200;fl=t;B=[[w*(Math.random()<.5?.1:.86),0]];while(B[B.length-1][1]<h*.45){const l=B[B.length-1];B.push([l[0]+(Math.random()-.5)*46,l[1]+14+Math.random()*24])}}
   const a=fl?Math.max(0,1-(t-fl)/480)*(((t-fl)/70|0)%2?.45:1):0;if(a>0){x.globalAlpha=a*.2;x.fillStyle=col;x.fillRect(0,0,w,h);x.globalAlpha=a;x.strokeStyle="#fff";x.lineWidth=2.200;x.shadowBlur=18;x.beginPath();B.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()}return}
  for(const f of P){const up=k!=="ash",v=((up?1-f.y:f.y)+t*.00005*f.s)%1,y=(up?1-v:v)*h,px=f.x*w+Math.sin(t*.0009+f.p)*16,a=Math.sin(v*3.140);x.globalAlpha=a*(k==="mote"?.35+.45*Math.sin(t*.003+f.p)**2:.75);
   if(k==="bubble"){x.shadowBlur=0;x.strokeStyle="#d9f8ff";x.lineWidth=1.200;x.beginPath();x.arc(px,y,f.r*2.200,0,7);x.stroke()}
   else if(k==="ash"){x.shadowBlur=0;x.fillStyle="#d9d5e6";x.save();x.translate(px,y);x.rotate(t*.0008*f.s+f.p);x.beginPath();x.ellipse(0,0,f.r*2.400,f.r*.7,0,0,7);x.fill();x.restore()}
   else{x.shadowBlur=8;x.fillStyle=col;x.beginPath();x.arc(px,y,f.r*(k==="ember"?.9:.75),0,7);x.fill()}}})()}
// his place, once its picture is in SCENES
const home1=m=>{const p=PLACES.find(p=>p.who[0]===m.id&&(window.SCENES||[]).includes(p.id));return p?`<div class="home"><h3>Where you live now</h3><div class="gilt"><img src="img/scenes/${p.id}.jpg" alt="${p.name}" loading="lazy" width="1200" height="800"></div><p>${p.text}</p></div>`:""};
const dlg=$("#prof");let home=0;
function show(){const m=by(location.hash.slice(1));if(!m){dlg.open&&dlg.close();return}
 const link=(window.BOT_LINKS||{})[m.id];
 dlg.style.setProperty("--c",TINT[m.id]);dlg.innerHTML=`<div class="bar"><button class="close">Close</button></div><div class="prof"><div class="pic"><img src="img/men/${m.id}.jpg" alt="${m.name}"><canvas aria-hidden="true"></canvas></div><div class="info"><div class="hall framed f-${m.id}"><div class="in"><span class="coin">${ic(m.id)}</span>
 <p class="gk" lang="el">${m.gk}</p><h2 id="pname" tabindex="-1" autofocus>${m.name}</h2><p>${m.title}. Looks ${m.looks}. Isn't.</p><p class="hook">${m.hook}</p><p class="about">${m.about}</p>
 ${m.last?'<p class="warn">Play him last. The whole family turns up at the end of his.</p>':""}
 ${link?`<a class="go" href="${encodeURI(link)}" target="_blank" rel="noopener">Play ${m.name}</a>`:""}
 <video class="mban" ${matchMedia("(prefers-reduced-motion:reduce)").matches?"":"autoplay"} muted loop playsinline preload="metadata" src="img/banners/${m.id}.mp4?v=2" poster="img/banners/${m.id}.jpg?v=2" aria-hidden="true"></video>
 <p class="said">"${m.quote}"</p>
 <h3>How he got you</h3><p>${m.got}</p>
 ${home1(m)}
 <h3>The goose</h3><p>${m.goose}</p>
 <h3>The family</h3>${ties(m)}
 <button class="copy">Copy the link to this page</button></div></div></div></div>`;
 if(!dlg.open){home=scrollY;dlg.showModal()}dlg.scrollTop=0;power(m.id);document.title=m.name+" | The Last Tithe"}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".close"))dlg.close();
 const c=e.target.closest(".copy");if(c){const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>c.textContent="Link copied",()=>prompt("Copy this link:",u))}});
dlg.addEventListener("close",()=>{document.title="The Last Tithe";if(by(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search);scrollTo({top:home,behavior:"instant"})});
addEventListener("hashchange",show);show();

const mb=$(".mood"),io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{rootMargin:"80px"});
function mood(k){mb.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));io.disconnect();
 $(".picks").innerHTML=MOODS[k][2].map(by).map(m=>`<button class="pick gilt" data-man="${m.id}" aria-label="${m.name}, ${m.title}"><video src="img/banners/${m.id}.mp4?v=2" poster="img/banners/${m.id}.jpg?v=2" muted loop playsinline preload="none"></video><span>${m.hook}</span></button>`).join("");
 $(".say").textContent=MOODS[k][1];if(!still)document.querySelectorAll(".picks video").forEach(v=>{v.muted=true;io.observe(v)})}
mb.insertAdjacentHTML("afterend",'<p class="say lede"></p>');
for(const k in MOODS){const b=document.createElement("button");b.dataset.k=k;b.textContent=MOODS[k][0];b.onclick=()=>mood(k);mb.append(b)}mood("funny");

const NS="http://www.w3.org/2000/svg",ms=$("#mapsvg");
const press=(g,f)=>{g.setAttribute("role","button");g.setAttribute("tabindex","0");g.addEventListener("click",f);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})};
// Drop a picture named after the place into img/scenes (like olympus.jpg) and it shows up on the map.
function place(p){ms.querySelectorAll(".pin").forEach(g=>g.setAttribute("aria-pressed",g.dataset.id===p.id));
 const box=$(".place"),m=by(p.who[0]);box.innerHTML=`<h3>${p.name}</h3><p>${p.text}</p><button class="meet" data-man="${m.id}">Meet ${m.name}</button>`;
 if((window.SCENES||[]).includes(p.id))box.insertAdjacentHTML("afterbegin",`<div class="gilt scene"><img src="img/scenes/${p.id}.jpg" alt="${p.name}" width="1200" height="800"></div>`)}
for(const p of PLACES){const g=document.createElementNS(NS,"g");g.setAttribute("class","pin");g.dataset.id=p.id;g.setAttribute("aria-label",p.name);g.setAttribute("transform",`translate(${p.x} ${p.y})`);g.innerHTML='<circle r="22" fill="transparent"/><circle class="h" r="13"/><circle class="c" r="7"/>';press(g,()=>{place(p);if(innerWidth<760)$(".place").scrollIntoView({block:"nearest",behavior:still?"auto":"smooth"})});ms.append(g)}
place(PLACES[0]);

const ws=$("#websvg"),pos={},seen=new Set;
ws.innerHTML='<defs><clipPath id="disc"><circle r="46"/></clipPath></defs>';
MEN.forEach((m,i)=>{const a=(i/11)*Math.PI*2-Math.PI/2;pos[m.id]=[320+Math.cos(a)*262,306+Math.sin(a)*250]});
for(const m of MEN)for(const k in m.ties){const key=[m.id,k].sort().join();if(seen.has(key))continue;seen.add(key);const l=document.createElementNS(NS,"path"),[x,y]=pos[m.id],[u,v]=pos[k];l.setAttribute("d",`M${x} ${y}Q320 306 ${u} ${v}`);l.setAttribute("class","tie");l.dataset.k=key;ws.append(l)}
const linked=(a,b)=>seen.has([a,b].sort().join());
for(const m of MEN){const g=document.createElementNS(NS,"g"),[x,y]=pos[m.id];g.setAttribute("class","node");g.dataset.id=m.id;g.setAttribute("aria-label",m.name);g.setAttribute("transform",`translate(${x} ${y})`);
 g.innerHTML=`<image href="img/faces/${m.id}.jpg" x="-46" y="-46" width="92" height="92" clip-path="url(#disc)"/><circle r="46"/><text y="73">${m.name}</text>`;press(g,()=>web(m));ws.append(g)}
function web(m){ws.querySelectorAll(".tie").forEach(l=>l.classList.toggle("on",l.dataset.k.split(",").includes(m.id)));
 ws.querySelectorAll(".node").forEach(g=>{g.classList.toggle("on",g.dataset.id===m.id);g.classList.toggle("dim",g.dataset.id!==m.id&&!linked(m.id,g.dataset.id))});
 const back=MEN.filter(o=>o.ties[m.id]&&!m.ties[o.id]);
 $(".webtext").innerHTML=`<h3>${m.name}</h3>${ties(m)}${back.length?`<p class="also">Also mixed up with ${back.map(o=>`<span class="nb"><button data-man="${o.id}">${o.name}</button>`).join(",</span> ")}.</span></p>`:""}`}
web(MEN[0]);

$(".post").innerHTML=LETTERS.map(l=>`<button class="letter" aria-expanded="false"><small>To ${by(l.id).name}</small><h3>${l.q}</h3><p class="truth">${l.a}</p><svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M32 3c8 0 10 5 16 7s11 5 11 13-1 9 1 15-4 12-10 15-10 8-18 8-11-4-17-6S4 47 4 39s3-9 1-16S11 11 18 9s7-6 14-6z"/><circle cx="32" cy="32" r="18" fill="none" stroke="#7d1220" stroke-width="2.500"/><path d="M35 18L23 34h8l-3 13 13-17h-8z" fill="#7d1220"/></svg></button>`).join("");
$(".post").addEventListener("click",e=>{const b=e.target.closest(".letter");b&&b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true")});
