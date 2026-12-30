const $=(s,r=document)=>r.querySelector(s),by=id=>MEN.find(m=>m.id===id);
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;

const god=m=>`<a class="god" href="#${m.id}"><img src="img/men/${m.id}.jpg" alt="" loading="lazy" width="800" height="1200"><span class="plate"><b>${m.name}</b><i lang="el">${m.gk}</i><span>${m.title}</span></span></a>`;
$(".colonnade").innerHTML=MEN.filter(m=>!m.last).map(god).join("");
$(".deep").innerHTML=god(by("kronos"));
$(".bites").innerHTML=MEN.map(m=>`<li><button data-man="${m.id}">${m.name}</button><span>${m.goose}</span></li>`).join("");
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
const dlg=$("#prof");let home=0;
function show(){const m=by(location.hash.slice(1));if(!m){dlg.open&&dlg.close();return}
 const link=(window.BOT_LINKS||{})[m.id];
 dlg.innerHTML=`<div class="bar"><button class="close">Close</button></div><div class="prof"><div class="pic"><img src="img/men/${m.id}.jpg" alt="${m.name}"></div><div class="info">
 <p class="gk" lang="el">${m.gk}</p><h2 id="pname" tabindex="-1" autofocus>${m.name}</h2><p>${m.title}. Looks ${m.looks}. Isn't.</p><p class="hook">${m.hook}</p><p class="about">${m.about}</p>
 ${m.last?'<p class="warn">Play him last. The whole family turns up at the end of his.</p>':""}
 ${link?`<a class="go" href="${encodeURI(link)}" target="_blank" rel="noopener">Play ${m.name}</a>`:""}
 <p class="said">"${m.quote}"</p>
 <h3>How he got you</h3><p>${m.got}</p>
 <h3>The goose</h3><p>${m.goose}</p>
 <h3>The family</h3>${ties(m)}
 <button class="copy">Copy the link to this page</button></div></div>`;
 if(!dlg.open){home=scrollY;dlg.showModal()}dlg.scrollTop=0;document.title=m.name+" | The Last Tithe"}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".close"))dlg.close();
 const c=e.target.closest(".copy");if(c){const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>c.textContent="Link copied",()=>prompt("Copy this link:",u))}});
dlg.addEventListener("close",()=>{document.title="The Last Tithe";if(by(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search);scrollTo({top:home,behavior:"instant"})});
addEventListener("hashchange",show);show();

const mb=$(".mood"),io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{rootMargin:"80px"});
function mood(k){mb.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));io.disconnect();
 $(".picks").innerHTML=MOODS[k][2].map(by).map(m=>`<button class="pick" data-man="${m.id}" aria-label="${m.name}, ${m.title}"><video src="img/banners/${m.id}.mp4" poster="img/banners/${m.id}.jpg" muted loop playsinline preload="none"></video><span>${m.hook}</span></button>`).join("");
 $(".say").textContent=MOODS[k][1];if(!still)document.querySelectorAll(".picks video").forEach(v=>{v.muted=true;io.observe(v)})}
mb.insertAdjacentHTML("afterend",'<p class="say lede"></p>');
for(const k in MOODS){const b=document.createElement("button");b.dataset.k=k;b.textContent=MOODS[k][0];b.onclick=()=>mood(k);mb.append(b)}mood("funny");

const NS="http://www.w3.org/2000/svg",ms=$("#mapsvg");
const press=(g,f)=>{g.setAttribute("role","button");g.setAttribute("tabindex","0");g.addEventListener("click",f);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})};
// Drop a picture named after the place into img/scenes (like olympus.jpg) and it shows up on the map.
function place(p){ms.querySelectorAll(".pin").forEach(g=>g.setAttribute("aria-pressed",g.dataset.id===p.id));
 const box=$(".place"),m=by(p.who[0]);box.innerHTML=`<h3>${p.name}</h3><p>${p.text}</p><button class="meet" data-man="${m.id}">Meet ${m.name}</button>`;
 if((window.SCENES||[]).includes(p.id))box.insertAdjacentHTML("afterbegin",`<img src="img/scenes/${p.id}.jpg" alt="${p.name}">`)}
for(const p of PLACES){const g=document.createElementNS(NS,"g");g.setAttribute("class","pin");g.dataset.id=p.id;g.setAttribute("aria-label",p.name);g.setAttribute("transform",`translate(${p.x} ${p.y})`);g.innerHTML='<circle r="22" fill="transparent"/><circle class="h" r="13"/><circle class="c" r="7"/>';press(g,()=>place(p));ms.append(g)}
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
 $(".webtext").innerHTML=`<h3>${m.name}</h3>${ties(m)}${back.length?`<p class="also">Also mixed up with ${back.map(o=>`<button data-man="${o.id}">${o.name}</button>`).join(", ")}.</p>`:""}`}
web(MEN[0]);

$(".post").innerHTML=LETTERS.map(l=>`<button class="letter" aria-expanded="false"><small>To ${by(l.id).name}</small><h3>${l.q}</h3><p class="truth">${l.a}</p><svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M32 3c8 0 10 5 16 7s11 5 11 13-1 9 1 15-4 12-10 15-10 8-18 8-11-4-17-6S4 47 4 39s3-9 1-16S11 11 18 9s7-6 14-6z"/><circle cx="32" cy="32" r="18" fill="none" stroke="#7d1220" stroke-width="2.500"/><path d="M35 18L23 34h8l-3 13 13-17h-8z" fill="#7d1220"/></svg></button>`).join("");
$(".post").addEventListener("click",e=>{const b=e.target.closest(".letter");b&&b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true")});
