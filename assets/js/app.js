
/* Aara's Desk. All content lives in /content/*.json (loaded by load.js into window.CONTENT). */
const C=window.CONTENT,SITE=C.site,PG=C.pages,$=s=>document.querySelector(s),ML=SITE.email;
document.documentElement.style.setProperty("--plate",`url("${new URL(SITE.image,document.baseURI).href}")`);
if(/[?&]debug/.test(location.search))document.body.classList.add("debug");
$("#hL").innerHTML=`<h1>${SITE.hero.title}</h1>`+SITE.hero.lines.map(l=>`<p>${l}</p>`).join("");
const G=s=>String(s).replace(/\[([^\]]+)\]/g,'<span class="gap">$1</span>');
const ROLES_P=SITE.rolesHtml,CONNECT=SITE.connectHtml;
const mail=(s,b)=>`mailto:${ML}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`;
let _st=0;
const stamp=()=>{const id="sp"+(++_st);return `<svg class="stamp2" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="${id}" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="50" cy="50" r="29" fill="none" stroke="currentColor" stroke-width="1.2"/><text font-size="9.4" font-weight="600" letter-spacing="1.1" fill="currentColor"><textPath href="#${id}">${("BY "+SITE.name+" · "+SITE.year+" ·").toUpperCase()}</textPath></text><path d="M50 39l3.2 7.2 7.8.9-5.8 5.3 1.6 7.7-6.8-3.9-6.8 3.9 1.6-7.7-5.8-5.3 7.8-.9z" fill="currentColor"/></svg>`};
const footInner=()=>`${stamp()}<div class="ft2"><b>© ${SITE.year} ${SITE.name}</b><span>${SITE.footer.line} <a href="mailto:${ML}">${ML}</a></span></div>`;
const footHTML=()=>`<footer class="sfoot2"><div class="fi">${footInner()}</div></footer>`;
/* ---------- content ---------- */
const THEMES=Object.fromEntries(Object.entries(C.projects.themes).map(([k,v])=>[k,[v.name,v.blurb]]));
const PJ=C.projects.projects.map(o=>[o.slug,o.theme,o.title,o.hook,o.problem,o.role,o.did,o.changed,(o.skills||[]).join(", "),o.note||"",o.lead,(o.evidence||[]).map(e=>[e.label,e.url||0]),o.micro||"",o.images||[]]);
const IL=C.invisible.tabs.map(t=>[t.title,t.text]),RINGS=C.invisible.rings,IL_URL=C.invisible.url;
const COMM=C.community.causes.map(c=>[c.name,c.entries.map(e=>[e.title,e.text||""])]);
const E=s=>String(s||"").replace(/"/g,"&quot;");
const link=l=>l.url?`<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`:l.hash?`<a href="#${l.hash}">${l.label}</a>`:l.label;
const pj=s=>PJ.find(p=>p[0]==s),dot=(s,t)=>`<p class="sticker">${t}</p>`;
const OSbar=`<div class="menu"><span>Projects</span><span id="clk"></span></div>`;
const FC={research:"#A9D2D0",product:"#EFC09B",gtm:"#E0966A",systems:"#D5C9BB"};
const FOLD=`<svg viewBox="0 0 84 66"><path d="M4 12h28l8 8h40v42H4z" fill="#EFC09B" stroke="#2C2229" stroke-width="3"/></svg>`;
function win(title,body,close){return `<div class="win"><div class="title"><span>${title}</span><button aria-label="Close window" onclick="location.hash='${close}'">×</button></div><div class="wb">${body}</div></div>`}
function projDoc(p){const rel=PJ.filter(x=>x[1]==p[1]&&x!=p).map(x=>`<a href="#project-${x[0]}">${x[2]}</a>`).join(" · ");
const sec=(h,x)=>x?`<div class="paper"><h4>${h}</h4><p>${G(x)}</p></div>`:"";
const gal=(p[13]||[]).length?`<div class="gal">${p[13].map((m,i)=>`<figure><button class="zoom" onclick="lightbox(${PJ.indexOf(p)},${i})" aria-label="Enlarge picture: ${E(m.alt)}"><img src="${m.src}" alt="${E(m.alt)}" loading="lazy"></button>${m.caption?`<figcaption>${m.caption}</figcaption>`:""}</figure>`).join("")}</div>`:"";
const evh=p[0]=="procrastination"?"Further reading":p[0]=="ops-layer"?"Explore the work":"Evidence";
const evl=(p[11]||[]).map(e=>`<li>${e[1]?`<a href="${e[1]}" target="_blank" rel="noopener">${e[0]}</a>`:e[0]}</li>`).join("");
const ev=evl||p[9]?`<div class="paper"><h4>${evh}</h4>${evl?`<ul class="evl">${evl}</ul>`:""}${p[9]?`<p class="dim">${p[9]}</p>`:""}</div>`:"";
return `<div class="phead"><div class="paper tape"><h2>${p[2]}</h2><p class="hw" style="font-size:1.5rem;margin:0">${p[3]}</p></div><div class="art">${ART[p[1]]}</div></div>
<div class="paper lead"><p>${G(p[10])}</p></div>${gal}
<div class="rot pgrid">${sec("The problem",p[4])}${sec("My role",p[5])}${sec("What I did",p[6])}${sec("What changed",p[7])}</div>
${ev}${p[12]?`<p class="micro">${p[12]}</p>`:""}
${p[0]=="ops-layer"?`<a class="btn" href="#invisible-layer">Open The Invisible Layer subpage</a>`:""}
<p style="margin-top:1rem">${p[8].split(", ").map(s=>`<span class="sticker">${s}</span>`).join("")}</p><p class="dim">Related: ${rel||"none yet"}</p>`}
function ilDoc(){const i=window.ilTab||0;return `<div class="tabs" role="tablist">${IL.map((t,k)=>`<button role="tab" aria-selected="${k==i}" onclick="ilTab=${k};route()">${t[0]}</button>`).join("")}</div><div class="paper graph"><p>${G(IL[i][1])}</p>${i==1?`<svg viewBox="-110 -110 220 220" width="100%" style="max-width:360px;display:block;margin:auto" role="img" aria-label="Six rings around a shared ground truth">${RINGS.map((r,k)=>`<circle r="${30+k*14}" fill="none" stroke="hsl(${240-k*35} 55% 55%)" stroke-width="7" opacity=".55"/>`).join("")}<circle r="22" fill="#2C2229"/><text y="3" fill="#F7EBDC" font-size="7" text-anchor="middle">shared ground truth</text></svg><p class="dim">${RINGS.join(" · ")}. The zoomable, clickable map is to build.</p>`:""}${i==2?`<div class="paper" style="max-width:420px"><b>Today</b><p>Blocked: vendor sample · Promised: Friday delivery · Needs confirming: invoice change</p><p class="dim">Mock view. A human confirms anything that affects money, promises, claims or accountability.</p></div>`:""}</div><p><a href="${IL_URL}" target="_blank" rel="noopener">Read the full piece and its build plan</a></p><p class="dim">This is a proposed system and a pattern I noticed, not a description of any company's internal processes.</p>`}
function projView(p,il){const i=PJ.indexOf(p),pv=PJ[i-1],nx=PJ[i+1],tk=p[1];
const side=`<nav class="pside" aria-label="All projects">${Object.entries(THEMES).map(([k,v])=>`<div class="ps-h">${v[0]}</div>${PJ.filter(x=>x[1]==k).map(x=>`<a href="#project-${x[0]}" class="${x==p?"sel":""}"${x==p?' aria-current="page"':""}>${x[2]}</a>`).join("")}`).join("")}</nav><label class="pjump"><span class="sr">Jump to a project</span><select onchange="location.hash='project-'+this.value">${PJ.map(x=>`<option value="${x[0]}"${x==p?" selected":""}>${x[2]}</option>`).join("")}</select></label>`;
const ctrl=c=>`<div class="pnav ${c}"><a class="btn2" ${pv?`href="#project-${pv[0]}"`:'aria-disabled="true"'}>← ${pv?"Previous project":"First project"}</a><span class="dim">${i+1} of ${PJ.length}</span><a class="btn2" ${nx?`href="#project-${nx[0]}"`:'aria-disabled="true"'}>${nx?"Next project":"Last project"} →</a></div>`;
const crumb=`<a href="#laptop">Projects</a> › <a href="#theme-${tk}">${THEMES[tk][0]}</a> › ${p[2]}`;
return `<div class="wrap"><div class="os">${OSbar}<div class="pbody">${side}<div class="pmain">${win(crumb,ctrl("")+projDoc(p)+ctrl("b"),"theme-"+tk)}${il?win("The Invisible Layer",ilDoc(),"project-ops-layer"):""}</div></div></div></div>`}
function laptopHTML(h){let t=null,p=null,il=false;
if(h.startsWith("theme-"))t=h.slice(6);else if(h.startsWith("project-")){p=pj(h.slice(8));t=p&&p[1]}else if(h=="invisible-layer"){p=pj("ops-layer");t="systems";il=true}
if(p)return projView(p,il);
const fold=Object.entries(THEMES).map(([k,v])=>`<button class="folder" onclick="location.hash='theme-${k}'">${FOLD.replace("#EFC09B",FC[k])}<b>${PJ.filter(x=>x[1]==k).length}</b><br>${v[0]}</button>`).join("");
const inner=t&&THEMES[t]?`<div style="padding:1.2rem .8rem">${win(`<a href="#laptop">Projects</a> › ${THEMES[t][0]}`,`<p class="themebar">${THEMES[t][0]}: ${THEMES[t][1]}</p><div class="grid rot">${PJ.filter(x=>x[1]==t).map(x=>`<button class="paper pc" onclick="location.hash='project-${x[0]}'"><div class="art sm">${ART[x[1]]}</div><b>${x[2]}</b><br><span class="dim">${x[3]}</span></button>`).join("")}</div>`,"laptop")}</div>`:`<div class="folders">${fold}</div>`;
return `<div class="wrap">${t?"":banner("laptop")}${t?"":`<p class="ctxline">I tend to work across the gaps between research, products and the people using them. These projects are a record of that: what I was trying to understand, what I actually did, and what changed as a result. Every project follows roughly the same shape: the problem, my role, what I did and what changed. No mystery meat methodology. No claiming I single-handedly changed an industry.</p>`}<div class="os">${OSbar}${inner}</div>${t?"":CONNECT}</div>`}
function whiteboardHTML(){const W=PG.whiteboard,pts=[[W.loop[0],70,215],[W.loop[1],190,90],[W.loop[2],330,215],[W.loop[3],480,125],[W.loop[4],630,215]];
return `<div class="wrap">${banner("whiteboard")}<div class="wbd"><svg class="loop" viewBox="0 0 700 280" width="100%" role="img" aria-label="${W.loop.join(", ")}"><path pathLength="1" d="M60 200 C60 70 190 50 250 130 S380 250 470 140 S640 60 640 200" fill="none" stroke="#2C2229" stroke-width="4" stroke-linecap="round"/><path pathLength="1" d="M640 200 l-12 -16 M640 200 l-18 -8" stroke="#2C2229" stroke-width="4" fill="none" stroke-linecap="round"/>${pts.map(a=>`<text class="hw" x="${a[1]}" y="${a[2]+22}" font-size="26" text-anchor="middle" fill="#17636B">${a[0]}</text>`).join("")}</svg><p>${G(W.text)}</p></div><h3 style="margin-top:1.2rem">${W.strengthsTitle}</h3><p class="dim">${W.strengthsHint}</p><div class="magnets">${W.strengths.map(s=>`<button class="mag" onclick="this.classList.toggle('f')" aria-label="${s.title}"><div class="ft"><b>${s.title}</b><br>${s.text}</div><div class="bk">Example: <a href="#project-${s.project}">${pj(s.project)[2]}</a></div></button>`).join("")}</div></div>`}
function spark(){const pts=Array.from({length:6},(_,i)=>`${i*9},${18-((i*7)%13)}`).join(" ");return `<svg viewBox="0 0 46 22"><polyline points="${pts}"/></svg>`}
const tile=t=>`<div class="tile">${spark()}<b>${t[0]}</b>${t[1]}${t[3]?'<span class="rep">reported</span>':""}<small>${G(t[2])}</small></div>`;
const bar=(v,m,c)=>`<div class="bar"><i style="width:${v/m*100}%;background:${c||"var(--violet)"}"></i></div>`;
const br=(l,v,m,txt,c)=>`<div class="br"><span>${l}</span>${bar(v,m,c)}<b>${txt||v}</b></div>`;
const cc=(h,s,b)=>`<div class="cc"><h4>${h}</h4>${s?`<p class="dim">${s}</p>`:""}${b}</div>`;
const meter=n=>`<span class="meter" aria-label="${["","evaluated","working","deep"][n]}">${[1,2,3].map(i=>`<i class="${i<=n?"on":""}"></i>`).join("")}</span>`;
const dots=(n,c)=>Array.from({length:n},(_,i)=>`<i class="${c||""}" style="--d:${(i*.05).toFixed(2)}s"></i>`).join("");
const TC={research:"var(--violet)",product:"#C97B4A",gtm:"#9A4F22",systems:"#2C2229"};
const vizOf=v=>{if(!v)return"";switch(v.type){
case"dots":return `<div class="dots${v.size?" "+v.size:""}">${dots(v.n)}</div>${v.label?`<span class="vl">${v.label}</span>`:""}`;
case"bars":return v.rows.map(r=>br(r.label,r.value,r.max,r.text,r.color)).join("");
case"split":return `<div class="dots big">${dots(v.a.n)}${dots(v.b.n,"alt")}</div><span class="vl"><i class="lgd"></i>${v.a.n} ${v.a.label} <i class="lgd alt"></i>${v.b.n} ${v.b.label}</span>`;
case"chips":return `<div class="chips2">${v.items.map(x=>`<span>${x}</span>`).join("")}</div>`;
case"boxes":return `<div class="ux">${v.items.map(x=>`<span>${x}</span>`).join("")}</div>`}return""};
const CARDS=C.impact.cards.map(c=>({th:c.theme,p:c.project,pl:c.linkLabel,n:c.number,suf:c.suffix||"",label:c.label,ctx:c.context,viz:vizOf(c.viz),out:c.soWhat,rep:c.reported?1:0}));
const icard=c=>`<article class="ic" style="--acc:${TC[c.th]}"><div class="ic-h"><span class="ic-t">${THEMES[c.th][0]}</span><a class="ic-l" href="#project-${c.p}">${c.pl} →</a></div><div class="ic-n"><b class="cu" data-n="${c.n}" data-suf="${c.suf||""}">${c.n}${c.suf||""}</b><span>${c.label}${c.rep?'<span class="rep">reported</span>':""}</span></div><p class="ic-c">${c.ctx}</p>${c.viz}<p class="ic-o"><b>So what</b> ${c.out}</p></article>`;
const TOOLSV=()=>{const I=C.impact;return `<div class="charts">`+I.tools.map(g=>cc(g.name,"",g.items.map(x=>`<div class="trow"><span>${x.name}</span>${meter(x.depth=="deep"?3:2)}</div>`).join(""))).join("")+cc(I.evaluated.title,I.evaluated.sub,I.evaluated.items.map(x=>`<div class="trow"><span>${x}</span>${meter(1)}</div>`).join(""))+`</div><p class="dim" style="margin-top:.75rem">Depth: ${meter(3)} deep · ${meter(2)} working · ${meter(1)} evaluated</p>`};
function monView(k){const I=C.impact;if(k=="Tools")return TOOLSV();
return `<p class="ctxline">${G(I.intro)}</p><div class="icg">${CARDS.map(icard).join("")}</div><p class="also"><b>Also</b> ${I.also.map(x=>`<span>${G(x)}</span>`).join("")}</p><p class="dim">${I.note}</p>`}
function monitorHTML(){const I=C.impact,N=I.tabs,k=window.monK||N[0].id;
return `<div class="wrap">${banner("monitor")}<div class="dash"><div class="side" role="tablist" aria-label="Dashboard views"><div class="brand">${I.brand[0]} <span>${I.brand[1]}</span></div>${N.map(n=>`<button role="tab" aria-selected="${n.id==k}" onclick="monK='${n.id}';route()">${n.label}</button>`).join("")}<div class="sfoot">${I.updated}</div></div><section class="dmain"><div class="dtop"><h3>${N.find(n=>n.id==k).label}</h3></div>${monView(k)}</section></div></div>`}
function countUp(){document.querySelectorAll(".cu").forEach(el=>{const n=+el.dataset.n,s=el.dataset.suf||"";if(calm()){el.textContent=n+s;return}const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1000),e=1-Math.pow(1-p,3);el.textContent=Math.round(n*e)+s;if(p<1)requestAnimationFrame(f)})(t0)})}
const REG={laptop:[490,355,380],whiteboard:[0,200,360],monitor:[904,300,440],watch:[700,531,300],glasses:[698,500,300],mirror:[600,225,420],notebook:[818,480,300]};
function banner(id,title,intro,acc){const B0=PG.banners[id]||{};title=title||B0.title;intro=intro||B0.intro;acc=acc||B0.accent;const[x,y,w]=REG[id],h=w*3/4;
return `<div class="banner" style="--acc:${acc}"><div class="bt2"><h2>${title}</h2><svg class="sq" viewBox="0 0 160 12" aria-hidden="true"><path d="M2 8 Q22 0 42 8 T82 8 T122 8 T158 8" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linecap="round"/></svg><p>${intro}</p></div><div class="bi"><div class="bimg" style="background-image:var(--plate);background-size:${1344/w*100}% auto;background-position:${x/(1344-w)*100}% ${y/(756-h)*100}%"></div><svg class="doo d1" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2l4.5 13.5L38 20l-13.5 4.5L20 38l-4.5-13.5L2 20l13.5-4.5z" fill="var(--acc)"/></svg><svg class="doo d2" viewBox="0 0 60 40" aria-hidden="true"><path d="M4 30c10-26 22-26 18-8s10 14 20-14" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/></svg></div></div>`}
const P4=(bg,body)=>`<svg viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="240" height="150" fill="${bg}"/>${body}</svg>`;
const ART={research:P4("#DCEBEA",`<path d="M28 124H216M28 124V26" stroke="#17636B" stroke-width="2.5" fill="none" stroke-linecap="round"/>${[[56,100],[76,84],[98,92],[120,66],[142,74],[166,48],[190,40]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="6" fill="#17636B" opacity=".75"/>`).join("")}<path d="M44 108C90 90 130 70 204 34" stroke="#E0966A" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="2 8"/>`),
product:P4("#F8E2CE",`<rect x="34" y="26" width="86" height="104" rx="12" fill="#fff" stroke="#2C2229" stroke-width="2.5"/><rect x="50" y="44" width="54" height="10" rx="5" fill="#17636B"/><rect x="50" y="64" width="54" height="30" rx="6" fill="#EFC09B"/><rect x="50" y="104" width="34" height="10" rx="5" fill="#2C2229" opacity=".7"/><rect x="134" y="46" width="76" height="72" rx="12" fill="#FCF5EB" stroke="#2C2229" stroke-width="2.5"/><circle cx="172" cy="82" r="16" fill="#E0966A"/>`),
gtm:P4("#F6D9CF",`${[[36,30],[76,52],[116,76],[156,100]].map((a,i)=>`<rect x="${a[0]}" y="${130-a[1]}" width="28" height="${a[1]}" rx="6" fill="${i==3?"#17636B":"#E0966A"}"/>`).join("")}<path d="M34 70L196 26" stroke="#2C2229" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M180 24l18 0-6 16" stroke="#2C2229" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
systems:P4("#E9E2D6",`<g stroke="#2C2229" stroke-width="2" fill="none"><path d="M120 75L50 40M120 75L190 40M120 75L50 112M120 75L190 112M50 40L50 112M190 40L190 112"/></g>${[[50,40],[190,40],[50,112],[190,112]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="13" fill="#EFC09B" stroke="#2C2229" stroke-width="2"/>`).join("")}<circle cx="120" cy="75" r="20" fill="#17636B"/>`)};
const TQ=C.timeline.entries.map(e=>({k:{milestone:"m",sidequest:"q",award:"a",move:"move",next:"o"}[e.kind],t:e.area=="education"?"e":e.area=="work"?"w":undefined,when:e.when,title:e.title,did:e.did,bec:e.madeMe,tag:e.tag,steps:e.steps&&e.steps.map(s=>[s.role,s.text])}));
const IC={q:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>`,a:`<svg width="22" height="22" viewBox="0 0 24 24" fill="#7A5A12" aria-hidden="true"><path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.5 6.8 19.2l1-5.9L3.5 9.2l5.9-.8z"/></svg>`,ch:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,pl:`<svg class="plane" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path fill="#17636B" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>`};
function tlRow(r,bi){
if(r.k=="m"){const core=`<time>${r.when}</time><h3>${r.title}</h3><p>${r.did}</p>`;
return `<article class="stn m ${r.t}" data-b="${bi}">${r.steps?`<button class="sh" aria-expanded="false" onclick="tlOpen(this)">${core}<span class="hint">See the four roles ${IC.ch}</span></button><div class="more"><div class="steps">${r.steps.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div></div>`:core}</article>`}
if(r.k=="q")return `<article class="stn q"><span class="qtag">${IC.q}Side quest</span><time>${r.when}</time><h4>${r.title}</h4><p>${r.did||""}</p></article>`;
if(r.k=="a")return `<article class="stn a"><span class="medal">${IC.a}</span><div><span class="qtag">Achievement unlocked</span><h4>${r.title}</h4><p>${r.did||r.when}</p></div></article>`;
if(r.k=="move")return `<article class="stn mv"><div class="mvin"><span class="ct">India</span><div class="arcw"><svg viewBox="0 0 320 90" aria-hidden="true"><path d="M10 80Q160 -30 310 80" fill="none" stroke="#17636B" stroke-width="2.5" stroke-dasharray="3 9" stroke-linecap="round"/></svg>${IC.pl}</div><span class="ct">UK</span></div><time>${r.when}</time></article>`;
return `<article class="stn nx"><span>${r.title}</span></article>`}
function watchHTML(){const f=window.tlF||"All",rows=TQ.filter(r=>f=="All"||r.k=="o"||r.k=="move"||r.t==(f=="Education"?"e":"w")),all=TQ.filter(r=>r.bec);
return `<div class="wrap">${banner("watch")}<div class="tltools"><div class="tabs" role="tablist">${["All","Education","Work"].map(x=>`<button role="tab" aria-selected="${x==f}" onclick="tlF='${x}';route()">${x}</button>`).join("")}</div></div><div class="tlgrid"><div class="tlx" id="tlx"><svg class="spine" aria-hidden="true"><path class="track"/><path class="grow"/><circle class="tip" r="9"/></svg>${rows.map(r=>tlRow(r,r.bec?all.indexOf(r):-1)).join("")}</div><aside class="madecol" aria-label="What it made me"><h3>What it made me</h3><p class="dim">Fills in as you scroll.</p><ol class="ladder">${all.map((r,i)=>`<li class="lvl" data-i="${i}"><span class="lk"></span><div><b>${r.tag}</b><p>${r.bec}</p></div></li>`).join("")}</ol></aside></div></div>`}
function tlInit(){const box=$("#tlx");if(!box)return;const svg=box.querySelector(".spine"),H=box.offsetHeight,W=box.offsetWidth,x=14;
svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.style.width=W+"px";svg.style.height=H+"px";
let d=`M${x},0 Q${x+12},30 ${x},60`;for(let y=120;y<=H+60;y+=60)d+=` T${x},${y}`;
const tr=svg.querySelector(".track"),gr=svg.querySelector(".grow");tr.setAttribute("d",d);gr.setAttribute("d",d);const L=gr.getTotalLength();gr.style.strokeDasharray=L;
const st=[...box.querySelectorAll(".stn")],ys=st.map(s=>s.offsetTop+30);
if(!box._t&&!calm())st.forEach(s=>s.classList.add("pre"));
svg.querySelectorAll(".dot-s").forEach(c=>c.remove());
ys.forEach((y,i)=>{const s=st[i];if(s.classList.contains("mv")||s.classList.contains("nx"))return;const c=document.createElementNS("http://www.w3.org/2000/svg","circle");c.setAttribute("cx",x);c.setAttribute("cy",y);c.setAttribute("r",s.classList.contains("m")?8:5);c.setAttribute("class","dot-s");c.dataset.i=i;svg.appendChild(c)});
box._t={L,gr,tip:svg.querySelector(".tip"),st,ys,H};tlScroll();if(!box._r){box._r=1;setTimeout(tlInit,300)}}
function tlScroll(){const box=$("#tlx");if(!box||!box._t)return;const{L,gr,tip,st,ys,H}=box._t,r=box.getBoundingClientRect(),reach=calm()?H:Math.max(0,Math.min(H,innerHeight*.7-r.top));
gr.style.strokeDashoffset=L*(1-reach/H);const pt=gr.getPointAtLength(L*reach/H);tip.setAttribute("cx",pt.x);tip.setAttribute("cy",pt.y);
st.forEach((s,i)=>{if(ys[i]<=reach+10){s.classList.remove("pre");s.classList.add("on")}});
box.querySelectorAll(".dot-s").forEach(c=>c.classList.toggle("on",ys[+c.dataset.i]<=reach));
const lv=[...document.querySelectorAll(".lvl")];let last=-1,n=0;lv.forEach((c,i)=>{const s=box.querySelector(`[data-b="${c.dataset.i}"]`),on=!!s&&ys[st.indexOf(s)]<=reach;c.classList.toggle("on",on);if(on){last=i;n++}});
lv.forEach((c,i)=>c.classList.toggle("now",i==last));const lad=document.querySelector(".ladder");if(lad)lad.style.setProperty("--p",lv.length>1?Math.max(0,(n-1)/(lv.length-1)):0)}
let tlRaf=0;addEventListener("scroll",()=>{if(!tlRaf)tlRaf=requestAnimationFrame(()=>{tlRaf=0;tlScroll()})},{passive:true});
addEventListener("resize",()=>{if($("#tlx"))tlInit()});
function tlOpen(b){const a=b.closest(".stn"),o=a.classList.toggle("open");b.setAttribute("aria-expanded",o);setTimeout(tlInit,60)}
function glassesHTML(){const A=PG.about;
return `<div class="wrap">${banner("glasses")}<div class="lens lg"><div><div class="pol">${A.photo&&A.photo.src?`<img src="${A.photo.src}" alt="${E(A.photo.alt)}" loading="lazy">`:`<div>${A.photoLabel}</div>`}</div><p class="hw" style="font-size:1.6rem">${A.lead}</p>${A.paragraphs.map(p=>`<p>${p}</p>`).join("")}</div><div><h3>${A.workWithTitle}</h3><div class="rot">${A.workWith.map(x=>`<p class="paper note">${x}</p>`).join("")}</div><h3>${A.joysTitle}</h3><p>${A.joys.map(x=>`<span class="sticker">${x}</span>`).join("")}</p><h3>${A.peopleSayTitle}</h3><div class="paper lined">${G(A.peopleSay)}</div></div></div></div>`}
function mirrorHTML(){const k=window.cmK||0,g=COMM[k],M=C.community;
return `<div class="wrap"><div class="cm"><aside class="cmL"><div class="mircle" role="img" aria-label="Round mirror reflecting the desk"><div class="mimg" style="background-image:var(--plate);background-size:395% auto;background-position:63.7% 51.7%"></div></div><div class="mstats">${M.stats.map(s=>`<div><b>${s.n}</b><span>${s.label}</span></div>`).join("")}</div></aside><section class="cmR"><h2>${M.title}</h2><svg class="sq" viewBox="0 0 160 12" aria-hidden="true" style="width:150px;display:block;margin:.1rem 0 1rem"><path d="M2 8 Q22 0 42 8 T82 8 T122 8 T158 8" fill="none" stroke="#E0966A" stroke-width="3" stroke-linecap="round"/></svg><p class="ctxline">${M.intro}</p><div class="tabs" role="tablist">${COMM.map((c,i)=>`<button role="tab" aria-selected="${i==k}" onclick="cmK=${i};route()">${c[0]}<span class="n">${c[1].length}</span></button>`).join("")}</div><div class="grid cmg">${g[1].map(e=>`<div class="paper c"><h4>${e[0]}</h4><p>${e[1]||"&nbsp;"}</p></div>`).join("")}</div></section></div></div>`}
function notebookHTML(){const N=PG.notebook;
return `<div class="wrap">${banner("notebook")}<div class="nb"><div class="lined"><h3 class="hw" style="font-size:1.6rem">${N.leftTitle}</h3><p>${G(N.leftText)}</p><p>${link(N.leftLink)}</p></div><div class="lined"><p class="hw" style="font-size:1.3rem">${N.rightTitle}</p>${N.pieces.map(x=>`<p>${link(x)}</p>`).join("")}</div></div></div>`}
const OBJ=C.objects.objects;
const SCN={whiteboard:whiteboardHTML,monitor:monitorHTML,watch:watchHTML,glasses:glassesHTML,mirror:mirrorHTML,notebook:notebookHTML};
const SC={};OBJ.filter(o=>o.kind=="scene").forEach(o=>{SC[o.id]=[o.tint||"#ffffff",SCN[o.id]||null]});
const T=s=>String(s==null?"":s).replaceAll("{{email}}",ML);
const STARS=`<svg viewBox="0 0 300 70" width="100%" role="img" aria-label="Constellation"><polyline points="20,55 80,20 140,45 200,12 270,48" fill="none" stroke="#F7EBDC" stroke-width="1.5"/>${[[20,55],[80,20],[140,45],[200,12],[270,48]].map(a=>`<text x="${a[0]}" y="${a[1]}" fill="#EFC09B" font-size="16" text-anchor="middle">★</text>`).join("")}</svg>`;
function renderBlocks(bs,plain){return bs.map(b=>{switch(b.t){
case"p":return `<p>${G(T(b.x))}</p>`;
case"hw":return `<p class="hw" style="font-size:${b.size||1.4}rem">${G(T(b.x))}</p>`;
case"h3":return `<h3>${G(T(b.x))}</h3>`;
case"h4":return `<h4>${G(T(b.x))}</h4>`;
case"dim":return `<p class="dim">${G(T(b.x))}</p>`;
case"sticker":return `<span class="sticker">${T(b.x)}</span>`;
case"quote":return `<p class="bub">${G(T(b.x))}<small>${b.by}</small></p>`;
case"btn":{if(plain)return b.mail?`<p><a href="${mail(b.mail.subject,b.mail.body)}">${b.label}</a></p>`:"";const h=b.mail?mail(b.mail.subject,b.mail.body):b.href||"#";return `<p style="margin:1.1rem 0 .3rem"><a class="btn" href="${h}"${b.disabled?' aria-disabled="true" onclick="return false"':""}>${b.label}</a></p>`}
case"paper":return `<div class="paper"><h4>${b.title}</h4>${renderBlocks(b.blocks,plain)}</div>`;
case"roles":return ROLES_P;
case"links":return b.items.map(i=>`<p>→ <a href="${i.href}">${i.label}</a></p>`).join("");
case"receipt":return plain?`<ul>${b.lines.map(l=>`<li>${l}</li>`).join("")}</ul>`:`<div class="rcpt">${b.lines.map(l=>`<p>${l}</p>`).join("")}</div>`;
case"postcard":return plain?`<p>${G(b.front)}</p><p>${G(b.back)}</p>`:`<div id="cooC"><div class="coo-front"><p class="hw" style="font-size:1.4rem">${G(b.front)}</p></div><div class="coo-back"><p class="hw" style="font-size:1.4rem">${G(b.back)}</p></div><button class="btn" onclick="$('#cooC').classList.toggle('flipped')">${b.flip||"Flip the postcard"}</button></div>`;
case"photo":return plain?(b.src?`<figure class="pfig"><img src="${b.src}" alt="${E(b.alt)}" loading="lazy"></figure>`:""):`<div class="pol" style="float:none;margin:1rem auto 0;width:220px">${b.src?`<img src="${b.src}" alt="${E(b.alt)}" loading="lazy">`:`<div>${b.label}</div>`}</div><p class="hw" style="font-size:1.25rem;text-align:center">${G(b.caption||"")}</p>`;
case"stars":return plain?"":STARS;
case"lined":return plain?"":`<div class="paper lined" style="height:90px"></div>`;
case"html":return b.x}return""}).join("")}
const PO=Object.fromEntries(Object.entries(C.popups.popups).map(([k,v])=>[k,[v.title,()=>renderBlocks(v.blocks),v.kind||""]]));
/* desk */
const LBL={},BX={};OBJ.forEach(o=>{LBL[o.id]=o.label;BX[o.id]=[...o.box,o.z]});
const ids=Object.keys(BX),isScene=id=>id in SC;
const pl=$("#plate"),stage=$("#stage"),hello=$("#hello"),sc=$("#scene"),pop=$("#pop"),tag=$("#tag"),ring=$("#ring"),HS={},fx=[];let S=1,prev="";
const calm=()=>document.body.classList.contains("calm")||matchMedia("(prefers-reduced-motion:reduce)").matches;
function fit(){const vw=innerWidth,vh=innerHeight;S=Math.max(vw/1344,vh/756);const w=1344*S,h=756*S,ox=(vw-w)/2,oy=(vh-h)/2;Object.assign(stage.style,{width:w+"px",height:h+"px",left:ox+"px",top:oy+"px"});
const tp=Math.max(14,oy+h*.03),fs=Math.min(34,Math.max(12.5,w*.0145)),hL=$("#hL"),lw=Math.min(w*.42,vw*.8);
if(vw<vh||ox+w*.014<0||lw<300){hello.style.cssText=`position:absolute;left:6vw;top:2.5vh;width:88vw;font-size:${Math.min(15,Math.max(11,vw/30))}px`;hL.style.cssText="position:static"}
else{let f=fs;hello.style.cssText=`position:absolute;inset:0;font-size:${f}px`;hL.style.cssText=`left:${ox+w*.014}px;top:${tp}px;width:${lw}px`;const lim=oy+h*(212/756);for(let i=0;i<40&&hL.getBoundingClientRect().bottom>lim&&f>8;i++){f-=.4;hello.style.fontSize=f+"px"}}}
fit();addEventListener("resize",fit);if(document.fonts)document.fonts.ready.then(fit);
const pc=(b,x,y)=>`left:${(x-b[0])/(b[2]-b[0])*100}%;top:${(y-b[1])/(b[3]-b[1])*100}%`;
const IDLE={watch:b=>`<i class="sec" style="${pc(b,865,628)};height:${14/(b[3]-b[1])*100}%"></i>`,mug:b=>`<svg class="steam" viewBox="0 0 10 24" style="left:30%;bottom:90%;width:40%;height:90%"><path d="M5 24c-4-5 4-8 0-12s3-7 0-12"/></svg>`,disco:b=>`<i class="gl" style="${pc(b,902,524)}">✦</i>`,monitor:b=>`<i class="cur" style="${pc(b,1060,386)}"></i>`};
let first=true;try{first=!localStorage.getItem("aaraSeen");localStorage.setItem("aaraSeen","1")}catch(e){}
let ARM=null;
[...ids].sort((a,b)=>BX[a][1]-BX[b][1]||BX[a][0]-BX[b][0]).forEach(id=>{const b=BX[id],e=document.createElement("button");e.className="hs";e.setAttribute("aria-label",LBL[id]);
e.style.cssText=`left:${b[0]/13.44}%;top:${b[1]/7.56}%;width:${(b[2]-b[0])/13.44}%;height:${(b[3]-b[1])/7.56}%;z-index:${b[4]}`;e.innerHTML=IDLE[id]?IDLE[id](b):"";
const show=()=>{tag.textContent=LBL[id];tag.style.left=(b[0]+b[2])/2/13.44+"%";tag.style.top=b[1]/7.56+"%";tag.style.opacity=1;const d=$("#dd");d.textContent=id=="headphones"?"♪ ✦":"✦ ✧";d.style.left=b[2]/13.44+"%";d.style.top=b[1]/7.56+"%";d.classList.add("on")},hide=()=>{tag.style.opacity=0;$("#dd").classList.remove("on")};
e.onmouseenter=e.onfocus=show;e.onmouseleave=e.onblur=hide;
e.onclick=()=>{if(matchMedia("(hover:none)").matches&&ARM!=id){Object.values(HS).forEach(x=>x.classList.remove("armed"));e.classList.add("armed");ARM=id;show();return}ARM=null;go(id)};HS[id]=e;stage.append(e)});
addEventListener("pointermove",e=>{if(e.pointerType!="mouse")return;ring.style.opacity=1;ring.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;ring.classList.toggle("on",!!e.target.closest(".hs"))});
const A=(el,kf,op)=>{const a=el.animate(kf,{fill:"forwards",...op});fx.push(a);return a};
const org=id=>{const b=BX[id];stage.style.transformOrigin=`${(b[0]+b[2])/2*S}px ${(b[1]+b[3])/2*S}px`};
function go(id){if(!isScene(id)||calm()){if(isScene(id)&&calm()){A(stage,{opacity:[1,0]},{duration:250}).onfinish=()=>location.hash=id;return}location.hash=id;return}
org(id);A(hello,{opacity:[1,0]},{duration:300});A(stage,{transform:["scale(1)","scale(2.7)"],filter:["blur(0)","blur(3px)"],opacity:[1,0]},{duration:600,easing:"ease-out"}).onfinish=()=>location.hash=id}
function comeBack(was){if(!isScene(was))return;if(calm()){stage.animate({opacity:[0,1]},{duration:200});return}org(was);hello.animate({opacity:[0,1]},{duration:400});stage.animate({transform:["scale(2.7)","scale(1)"],filter:["blur(3px)","blur(0)"],opacity:[0,1]},{duration:650,easing:"cubic-bezier(.3,1.25,.5,1)"})}
function unfold(id){pop.style.display="flex";const bx=$("#pop .box");if(calm()){pop.animate({opacity:[0,1]},{duration:200});return}const h=HS[id];if(!h){bx.animate({opacity:[0,1],transform:["scale(.9)","none"]},{duration:250});return}
const q=h.getBoundingClientRect(),w=bx.getBoundingClientRect(),dx=q.left+q.width/2-(w.left+w.width/2),dy=q.top+q.height/2-(w.top+w.height/2);
bx.animate([{transform:`translate(${dx}px,${dy}px) scale(.15) rotate(-8deg)`,opacity:0},{transform:"translate(0) scale(1)",opacity:1}],{duration:380,easing:"cubic-bezier(.3,1.3,.5,1)"})}
function lvl(){const h=sc.querySelector("h2");if(h){h.setAttribute("role","heading");h.setAttribute("aria-level","1")}}
function fadeIn(){lvl();const c=calm();sc.animate(c?{opacity:[0,1]}:{opacity:[0,1],transform:["scale(1.03)","scale(1)"]},{duration:c?200:420,easing:"ease-out"})}
function back(id,label){const b=BX[id]||BX.laptop,W=46,bw=b[2]-b[0],bh=b[3]-b[1],H=Math.min(40,W*bh/bw),W2=H*bw/bh;
return `<div class="topbar"><div class="tb-in"><button class="back" onclick="location.hash=''" aria-label="Back to the desk"><span class="bt" style="width:${W2}px;height:${H}px;background-image:var(--plate);background-size:${1344/bw*W2}px ${756/bh*H}px;background-position:-${b[0]/bw*W2}px -${b[1]/bh*H}px"></span><span class="bl"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Back to the desk</span></button><span class="crumb">${label||LBL[id]||""}</span></div></div>`}
function tidy(){const Pl=PG.plain,A=PG.about,Wb=PG.whiteboard,N=PG.notebook,I=C.impact,PP=C.popups.popups;
const ts=(id,h,from,body)=>`<section id="t-${id}" class="ts"><h2>${h}</h2><p class="from">${from}</p>${body}</section>`;
const pp=p=>`<article class="pp"><h4>${p[2]}</h4><p class="hook">${p[3]}</p>${(p[13]||[]).map(m=>`<figure class="pfig"><img src="${m.src}" alt="${E(m.alt)}" loading="lazy">${m.caption?`<figcaption>${m.caption}</figcaption>`:""}</figure>`).join("")}<p>${G(p[10])}</p><dl><dt>The problem</dt><dd><p>${G(p[4])}</p></dd><dt>My role</dt><dd><p>${G(p[5])}</p></dd><dt>What I did</dt><dd><p>${G(p[6])}</p></dd><dt>What changed</dt><dd><p>${G(p[7])}</p></dd>${(p[11]&&p[11].length)||p[9]?`<dt>Evidence</dt><dd>${(p[11]||[]).map(e=>e[1]?`<a href="${e[1]}" target="_blank" rel="noopener">${e[0]}</a>`:e[0]).join("<br>")}${p[9]?`<p class="dim">${p[9]}</p>`:""}</dd>`:""}<dt>Skills</dt><dd>${p[8]}</dd></dl>${p[12]?`<p class="micro">${p[12]}</p>`:""}</article>`;
const body={
about:()=>`${A.paragraphs.map(p=>`<p>${p}</p>`).join("")}<h3>${A.workWithTitle}</h3><ul>${A.workWith.map(x=>`<li>${x}</li>`).join("")}</ul><h3>${A.joysTitle}</h3><p>${A.joys.join(", ")}.</p><h3>${A.peopleSayTitle}</h3><p>${G(A.peopleSay)}</p>`,
looking:()=>`<p>${Pl.lookingIntro}</p>${ROLES_P}<p>${G(Pl.lookingFooter)}</p>`,
projects:()=>Object.entries(THEMES).map(([k,v])=>`<h3>${v[0]}: ${v[1]}</h3>`+PJ.filter(x=>x[1]==k).map(pp).join("")).join("")+`<h3>Subpage: The Invisible Layer</h3><p class="from">${Pl.ilNote}</p>`+IL.map(i=>`<p><b>${i[0]}.</b> ${G(i[1])}</p>`).join("")+CONNECT,
work:()=>`<p>The loop: ${Wb.loop.join(", ").toLowerCase()}.</p><p>${G(Wb.text)}</p><h3>${Wb.strengthsTitle}</h3><ul>${Wb.strengths.map(s=>`<li><b>${s.title}.</b> ${s.text} Example: <a href="#project-${s.project}">${pj(s.project)[2]}</a>.</li>`).join("")}</ul>`,
impact:()=>CARDS.map(c=>`<h3>${c.n}${c.suf||""} ${c.label}${c.rep?" (reported)":""}</h3><p>${c.ctx} ${c.out}</p>`).join("")+`<h3>Tools</h3><ul>${I.tools.map(g=>`<li><b>${g.name}:</b> ${g.items.map(x=>x.name).join(", ")}</li>`).join("")}<li><b>${I.evaluated.title}:</b> ${I.evaluated.items.join(", ")}</li></ul>`,
timeline:()=>`<ol>${TQ.map(r=>`<li><b>${r.when}: ${r.title}.</b> ${r.did||""} ${r.bec?`<i>It made me: ${r.bec}</i>`:""}</li>`).join("")}</ol>`,
community:()=>COMM.map(g=>`<h3>${g[0]}</h3><ul>${g[1].map(e=>`<li><b>${e[0]}.</b> ${e[1]}</li>`).join("")}</ul>`).join(""),
writing:()=>`<p>${G(N.leftText)} ${link(N.leftLink)}</p><ul>${N.pieces.map(x=>`<li>${link(x)}</li>`).join("")}</ul>`,
off:()=>["headphones","disco","pegasus","coo"].map(k=>`<h3>${PP[k].title}</h3>`+renderBlocks(PP[k].blocks,true)).join(""),
contact:()=>renderBlocks(PP.contact.blocks,true)+`<p>${G(Pl.cvLine)}</p><h3>What I'm up to now</h3>`+renderBlocks(PP.mug.blocks,true)};
return `<div class="tp"><header><h1>${SITE.name}</h1><p class="lead">${Pl.lead}</p><p>${Pl.intro}</p><nav aria-label="Contents"><h2 class="sr">Contents</h2><ol class="toc">${Pl.sections.map(x=>`<li><a href="#tidy-${x.id}">${x.title}</a></li>`).join("")}</ol></nav></header>${Pl.sections.map(x=>ts(x.id,x.title,x.from,(body[x.id]||(()=>""))())).join("")}</div>`}
$("#foot").innerHTML=footInner();
$("#load").style.opacity=1;
function route(){const h=location.hash.slice(1),was=prev;const lap=h=="laptop"||h.startsWith("theme-")||h.startsWith("project-")||h=="invisible-layer";prev=lap?"laptop":h;
fx.forEach(a=>a.cancel());fx.length=0;pop.style.display="none";$("#panel").style.display="none";document.body.classList.remove("in-scene");
if(h=="tidy"||h.startsWith("tidy-")){document.body.classList.add("in-scene","plain");sc.style.setProperty("--page","var(--bg)");sc.innerHTML=back("laptop","Plain view")+tidy()+footHTML();lvl();{const el=h=="tidy"?null:document.getElementById("t-"+h.slice(5));if(el)el.scrollIntoView();else scrollTo(0,0)}return}
document.body.classList.remove("plain");if($("#plainL"))$("#plainL").checked=false;
if(lap){document.body.classList.add("in-scene");sc.style.setProperty("--page","color-mix(in srgb,#cfe4e2 45%,var(--bg))");sc.innerHTML=back("laptop")+laptopHTML(h)+footHTML();scrollTo(0,0);fadeIn();setTimeout(()=>{const c=$("#clk");if(c)c.textContent=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});return}
if(isScene(h)){document.body.classList.add("in-scene");sc.style.setProperty("--page",`color-mix(in srgb,${SC[h][0]} 45%,var(--bg))`);sc.innerHTML=back(h)+SC[h][1]()+footHTML();scrollTo(0,0);fadeIn();if(h=="watch")tlInit();if(h=="monitor")countUp();return}
if(h=="mouse"){$("#panel").style.display="block";return}
if(PO[h]){const p=PO[h],box=$("#pop .box");box.className="box "+(p[2]||"");$("#popc").innerHTML=`<h2>${p[0]}</h2>`+p[1]();unfold(h);$(".x").focus();return}
if(h){document.body.classList.add("in-scene");sc.style.setProperty("--page","var(--bg)");sc.innerHTML=back("laptop","Not found")+`<div class="wrap"><h2>This object isn't on the desk.</h2><p>Try the desk instead.</p></div>`;return}
comeBack(was)}
addEventListener("hashchange",route);
$(".x").onclick=()=>location.hash="";pop.onclick=e=>{if(e.target==pop)location.hash=""};
addEventListener("keydown",e=>{if(e.key=="Escape"&&location.hash)location.hash=""});
$("#pc").onclick=()=>location.hash="";
$("#big").onchange=e=>document.documentElement.classList.toggle("big",e.target.checked);
$("#calm").onchange=e=>document.body.classList.toggle("calm",e.target.checked);
$("#plainL").onchange=e=>{if(e.target.checked)location.hash="tidy"};
route();
const im=new Image();im.onload=im.onerror=()=>setTimeout(()=>{$("#load").style.opacity=0;setTimeout(()=>$("#load").remove(),450)},first?500:0);im.src=new URL(SITE.image,document.baseURI).href;

function lightbox(pi,i){const m=PJ[pi][13][i],el=document.createElement("div");el.id="lb";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label","Enlarged picture");
el.innerHTML=`<button class="x" aria-label="Close picture">×</button><figure><img src="${m.src}" alt="${E(m.alt)}">${m.caption?`<figcaption>${m.caption}</figcaption>`:""}</figure>`;
const k=e=>{if(e.key=="Escape"){e.stopPropagation();close()}},close=()=>{el.remove();document.removeEventListener("keydown",k,true)};
el.onclick=e=>{if(e.target==el||e.target.closest(".x"))close()};document.addEventListener("keydown",k,true);document.body.appendChild(el);el.querySelector(".x").focus()}
