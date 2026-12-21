(function(){
"use strict";
/* ---------------- vista (ver js/views.js) ---------------- */
const VIEW = window.VIEW || "todo";
const V = VIEWS[VIEW] || VIEWS.todo;
if(V.ids){
  const byId = Object.fromEntries(P.map(p=>[p.id,p]));
  P.splice(0, P.length, ...V.ids.map(i=>byId[i]).filter(Boolean));
  P.forEach(p=>{ p.feature = (p.id===V.feature); });
  const keep = TIMELINE.filter(x=>P.some(p=>p.id===x.pid)); TIMELINE.splice(0, TIMELINE.length, ...keep);
}
if(V.skills) Object.keys(SKILLS).forEach(k=>{ if(!V.skills.includes(k)) delete SKILLS[k]; });
["es","en"].forEach(l=>{
  Object.assign(T[l], (V.t && V.t[l]) || {});
  if(T[l]["hero.lede"]) T[l]["hero.lede"] = T[l]["hero.lede"].replace("{n}", P.length).replace("{play}", P.filter(p=>PLAY[p.id] && PLAY[p.id].embed).length);
});
if(VIEW!=="todo"){
  const webN = P.filter(p=>p.tags.includes("web")).length;
  document.querySelectorAll(".facts > span").forEach((el,i)=>{
    if(i===0) el.querySelector("b").textContent = V.gallery ? ART.length : P.length;
    else if(i===1 && V.gallery) el.querySelector("b").textContent = P.length;
    else if(i===1) el.querySelector("b").textContent = webN;
    else el.remove();
  });
  const st = document.querySelector(".statsheet"); if(st) st.remove();
  /* CV de texto: solo los proyectos de la vista, en su orden */
  document.querySelectorAll(".cv-main").forEach(m=>{
    const arts = [...m.querySelectorAll("article")];
    const by = Object.fromEntries(arts.map(a=>[a.querySelector("h3").textContent.trim(), a]));
    arts.forEach(a=>a.remove());
    const lang = m.closest(".cv").dataset.cvlang, pj = (V.cv && V.cv.proj) || {};
    P.forEach(p=>{
      let a = by[p.title], o = pj[p.id] && pj[p.id][lang];
      if(!a && o){ a = document.createElement("article"); a.innerHTML = '<h3></h3><p class="cv-meta mono"></p><p></p>'; a.querySelector("h3").textContent = p.title; }
      if(!a) return;
      if(o){ const ps = a.querySelectorAll("p"); ps[0].textContent = o[0]; ps[1].textContent = o[1]; }
      m.appendChild(a);
    });
  });
  if(V.cv) ["es","en"].forEach(l=>{
    const box = document.querySelector('.cv[data-cvlang="'+l+'"]'); if(!box || !V.cv[l]) return;
    box.querySelector(".cv-role").textContent = V.cv[l].role;
    if(V.cv[l].summary){ const sp = box.querySelector(".cv-side .cv-block:first-child p:not(.cv-role):not(.cv-meta)"); if(sp) sp.textContent = V.cv[l].summary.replace("{play}", P.filter(p=>PLAY[p.id] && PLAY[p.id].embed).length); }
    if(V.cv.noHighlights){ const hh = [...box.querySelectorAll("h4")].find(x=>/^(Destacados|Highlights)$/.test(x.textContent.trim())); if(hh) hh.parentElement.remove(); }
    const h = [...box.querySelectorAll("h4")].find(x=>/^(Habilidades|Skills)$/.test(x.textContent.trim()));
    if(h && h.nextElementSibling) h.nextElementSibling.textContent = V.cv[l].skills;
    const ht = [...box.querySelectorAll("h4")].find(x=>/^(Herramientas|Tools)$/.test(x.textContent.trim()));
    if(V.cv[l].tools && ht && ht.nextElementSibling) ht.nextElementSibling.textContent = V.cv[l].tools;
  });
}
if(VIEW!=="todo"){
  /* en las vistas, "PDF" imprime un CV de una página con el contenido de la vista */
  const lk = document.createElement("link"); lk.rel="stylesheet"; lk.media="print"; lk.href="css/print-cv.css"; document.head.appendChild(lk);
  Object.assign(T.es,{"pdf.btn":"Imprimir / PDF","pdf.btn2":"Imprimir o guardar como PDF (1 página)"});
  Object.assign(T.en,{"pdf.btn":"Print / PDF","pdf.btn2":"Print or save as PDF (1 page)"});
  document.querySelectorAll(".pdf-link").forEach(a=>{ a.classList.remove("pdf-link"); a.classList.add("print-btn"); a.removeAttribute("href"); a.removeAttribute("download"); a.setAttribute("role","button"); a.tabIndex=0; });
  const cvBox = document.querySelector("details.cv-wrap"); let cvWasOpen = false;
  window.addEventListener("beforeprint",()=>{ cvWasOpen = cvBox.open; cvBox.open = true; });
  window.addEventListener("afterprint",()=>{ cvBox.open = cvWasOpen; });
  document.querySelectorAll(".print-btn").forEach(b=>{ b.addEventListener("click",()=>window.print()); b.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); window.print(); } }); });
}
if(V.gallery){
  document.getElementById("galeria").hidden = false;
  const nav = document.querySelector("nav.nav a[href='#proyectos']");
  if(nav){ const a = nav.cloneNode(true); a.href="#galeria"; a.title="Galería"; const sp=a.querySelector("span"); sp.dataset.i18n="g.nav"; sp.textContent="Galería"; nav.before(a); }
  /* contacto: ArtStation en lugar de itch.io */
  const cts = document.querySelectorAll(".contact .ct"); const last = cts[cts.length-1];
  if(last){ last.querySelector(".mono").textContent="ArtStation"; last.querySelector(".v").textContent="mynameisjuanma14";
    const lk = last.querySelector(".acts a"); lk.href="https://www.artstation.com/mynameisjuanma14"; lk.dataset.i18n="ct.open"; lk.textContent="Abrir perfil ↗"; }
}
/* áreas y materias de la vista (todo = las tres) */
const AREA_KEYS = V.areas || ["gd","prog","arte"];
const COURSE_KEYS = V.courses || AREA_KEYS;
if(VIEW!=="todo"){
  ["es","en"].forEach(l=>{
    const h = [...document.querySelectorAll('.cv[data-cvlang="'+l+'"] h4')].find(x=>/^(Formación|Education)$/.test(x.textContent.trim()));
    const p = h && h.nextElementSibling;
    if(p) COURSE_KEYS.forEach(k=>p.insertAdjacentText("beforeend"," "+T[l][COURSE_H[k]]+": "+COURSES[k][l].join(", ")+"."));
  });
}
if(AREA_KEYS.length===1) ["es","en"].forEach(l=>{ T[l]["s2.title"] = AREAS[AREA_KEYS[0]].title[l]; T[l]["s2.sub"] = ""; });

/* collage del inicio: las primeras 4 capturas de la vista (o piezas de la galería en Arte) */
function buildCollage(){
  if(VIEW==="todo") return;
  const col = document.getElementById("collage");
  col.querySelectorAll(".ph").forEach(b=>b.remove());
  const note = col.querySelector(".cl-note");
  const cands = V.gallery ? ["personaje.mp4","figura-sombra.jpg","dragon.jpg","bosque.jpg"].map(n=>ART.find(g=>g.src.endsWith(n))).map(g=>({id:null,img:g.poster||g.src,title:L(g.cat)})) : P.filter(p=>p.img).slice(0,4);
  cands.slice(0,4).forEach((p,i)=>{
    const b = document.createElement("button"); b.type="button"; b.className="ph p"+(i+1); if(p.id) b.dataset.open=p.id; else b.dataset.goto="galeria";
    const im = document.createElement("img"); im.src = p.img; im.alt = p.id ? p.title : "";
    const cp = document.createElement("span"); cp.className = "cap"; cp.textContent = p.title;
    b.append(im, cp);
    col.insertBefore(b, note);
  });
}
/* ---------------- state ---------------- */
let lang = "es";
try{ const s = localStorage.getItem("nohru-lang"); if(s==="es"||s==="en") lang=s; else if((navigator.language||"").slice(0,2)!=="es") lang="en"; }catch(e){}
let filter = "all", skillFilter = null;
const $ = s=>document.querySelector(s);
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const t = k=>T[lang][k] ?? k;
const L = o=> (o && typeof o==="object") ? (o[lang] ?? o.es) : o;

function applyStatic(){
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-cvlang]").forEach(el=>{ el.hidden = el.dataset.cvlang!==lang; });
  document.querySelectorAll("[data-i18n]").forEach(el=>{ const v=T[lang][el.dataset.i18n]; if(v!=null) el.innerHTML=v; });
  document.querySelectorAll("[data-i18n-html]").forEach(el=>{ const v=T[lang][el.dataset.i18nHtml]; if(v!=null) el.innerHTML=v; });
  document.querySelectorAll(".pdf-link").forEach(a=>{ a.href = "JuanManuelHruby-"+(V.pdf||"GameDesigner")+"-"+(lang==="en"?"EN":"ES")+".pdf"; });

  $("#lang-es").setAttribute("aria-pressed", lang==="es"); $("#lang-en").setAttribute("aria-pressed", lang==="en");
}

function renderFilters(){
  const box = $("#filters");
  let h = FILTERS.map(([k,key])=>`<button type="button" class="chip" data-f="${k}" aria-pressed="${!skillFilter && filter===k}">${esc(t(key))}</button>`).join("");
  if(skillFilter) h += `<button type="button" class="chip skillf" data-clear="1" aria-pressed="true">${esc(t("f.skill"))}: ${esc(L(SKILLS[skillFilter]))} ✕</button>`;
  box.innerHTML = h;
}
function sketchHTML(p){
  return `<div class="sketch" role="img" aria-label="${esc(p.title)}"><div><b>${esc(p.title)}</b><span>${esc(L(p.sketch))}</span></div></div>`;
}
function renderGrid(){
  const grid = $("#grid");
  grid.innerHTML = P.map((p,i)=>{
    const st = STATUS[p.status], d = DESIGN[p.id];
    return `<button type="button" class="card${p.feature?" feature":""}" data-i="${i}" data-id="${p.id}" aria-label="${esc(p.title)}">
      <div class="shot">${p.img?`<img src="${p.img}" alt="${esc(p.title)}" loading="${i<3?"eager":"lazy"}" ${p.hover?`data-hover="${p.hover}" data-still="${p.img}"`:""}>`:sketchHTML(p)}<span class="stamp${p.status==="done"||p.status==="finished"?" done":""}">${esc(L(st))}</span>${(PLAY[p.id]&&PLAY[p.id].embed)?`<span class="playable">▶ ${esc(t("ds.playbadge"))}</span>`:""}</div>
      <div class="meta">
        <h3>${esc(p.title)}</h3>
        <p class="pitch">${esc(L(d.hook))}</p>
        <div class="tags"><span class="tag-role">${esc(L(p.role))}</span><span>${esc(L(d.size))}</span><span>${esc(p.engine)}</span></div>
      </div></button>`;
  }).join("");
  applyFilter();
}
function matches(p){
  if(skillFilter) return p.skills.includes(skillFilter);
  return filter==="all" || p.tags.includes(filter);
}
function applyFilter(){
  let n=0;
  document.querySelectorAll(".card").forEach(c=>{
    const p = P[+c.dataset.i]; const ok = matches(p); if(ok) n++;
    c.hidden = !ok && !skillFilter; c.classList.toggle("dim", !ok && !!skillFilter);
    c.classList.toggle("feature", !!p.feature && filter==="all" && !skillFilter);
  });
  $("#empty").hidden = n>0;
}
function renderAreas(){
  const chip = x=>`<li>${esc(x)}</li>`;
  $("#areas-box").innerHTML = AREA_KEYS.map(k=>{
    const A = AREAS[k];
    const rows = A.ids.map(id=>P.find(p=>p.id===id)).filter(Boolean).map(p=>`<li><button type="button" data-open="${p.id}"><i class="ico">${ICONS[p.id]?`<img src="${ICONS[p.id]}" alt="" width="40" height="40" loading="lazy">`:`<em aria-hidden="true">${esc(p.title.replace(/^(El|La|Lo) /,"").charAt(0))}</em>`}</i><div><b>${esc(p.title)}</b><span>${esc(L(p.role))}</span></div></button></li>`).join("");
    const chips = A.chips.skills ? A.chips.skills.map(x=>chip(L(SKILLS[x]||{es:x,en:x}))).join("") : L(A.chips.list).map(chip).join("");
    const pr = A.principles ? `<h4 class="mono area-h">${esc(t("ar.how"))}</h4><div class="principles">${PRINCIPLES.map(p=>`<div class="pr"><h3>${esc(L(p.t))}</h3><p>${esc(L(p.d))}</p><span class="ev">${esc(L(p.e))}</span></div>`).join("")}</div>` : "";
    const prev = (A.preview && VIEW==="todo") ? `<div class="area-prev">${["cofre-09","cabin-08","figura-sombra","dragon","radio-poster","casa-03"].map(n=>ART.find(g=>g.src.includes(n+"."))).map(g=>`<img src="${g.src}" alt="${esc(L(g.cat))}" loading="lazy">`).join("")}</div><p><a class="btn" href="arte.html">${esc(t("ar.more"))}</a></p>` : "";
    const docs = (A.docs && VIEW!=="arte") ? `<h4 class="mono area-h docs-h">${esc(t("ar.docs"))}</h4><p class="area-docs-d">${esc(t("ar.docs.d"))}</p><div class="docs">${DOCS.map(d=>{const p=P.find(x=>x.id===d.pid);return `<button type="button" class="doc${d.tall?" tall":""}${d.logo?" logo":""}" data-open="${d.pid}"${d.op?` data-op="1"`:""}><img src="${d.img}" alt="${esc(p.title)}" loading="lazy"><span class="mono">${esc(p.title)} · ${esc(t(d.k))}</span></button>`}).join("")}</div>` : "";
    const offer = (V.offer && k===AREA_KEYS[0]) ? `<div class="offer"><h3>${esc(L(OFFER.title))}</h3><p class="offer-sub">${esc(L(OFFER.sub))}</p><div class="offer-grid">${OFFER.items.map(x=>`<div><b>${esc(L(x.t))}</b><p>${esc(L(x.d))}</p></div>`).join("")}</div><p class="offer-cta"><a class="btn primary" href="mailto:nohrugames@gmail.com">${esc(L(OFFER.cta))}</a> <button type="button" class="btn" data-open="futbol">${esc(L(OFFER.ex))}</button></p></div>` : "";
    return `${offer}<article class="area" id="${A.anchor}">
      ${AREA_KEYS.length>1?`<h3>${esc(L(A.title))}</h3>`:""}
      <p class="area-intro">${esc(L(A.intro))}</p>
      <div class="area-cols">
        <div><h4 class="mono area-h">${esc(t("ar.did"))}</h4><ul class="area-rows">${rows}</ul></div>
        <div><h4 class="mono area-h">${esc(t("ar.stack"))}</h4><ul class="toolrow">${chips}</ul></div>
      </div>${pr}${docs}${prev}</article>`;
  }).join("");
}
function renderCourses(){
  const box = document.getElementById("courses-box"); if(!box) return;
  box.hidden = false;
  box.innerHTML = COURSE_KEYS.map(k=>`<h4 class="mono courses-h">${esc(t(COURSE_H[k]))}</h4><ul class="courses">${COURSES[k][lang].map(c=>`<li>${esc(c)}</li>`).join("")}</ul>`).join("");
}
function renderTimeline(){
  $("#timeline").innerHTML = TIMELINE.map(x=>{
    const p = P.find(q=>q.id===x.pid);
    return `<li class="${x.uade?"uade":""}"><span class="when mono">${esc(L(x.when))}</span><span class="what">${esc(L(x.what))} · <button type="button" data-open="${x.pid}">${esc(p.title)}</button></span></li>`;
  }).join("");
}
function renderSkills(){
  const box = $("#skills"); const cap = box.querySelector(".cap");
  box.innerHTML=""; box.appendChild(cap);
  Object.keys(SKILLS).forEach(k=>{
    const n = P.filter(p=>p.skills.includes(k)).length;
    const b = document.createElement("button"); b.type="button"; b.className="skill"; b.dataset.skill=k;
    b.innerHTML = `${esc(L(SKILLS[k]))}<small>×${n}</small>`; box.appendChild(b);
  });
}
function renderAll(){ applyStatic(); buildCollage(); renderGallery(); renderFilters(); renderGrid(); renderAreas(); renderCourses(); renderTimeline(); renderSkills(); if(dlg.open) openSheet(cur, true); }

/* ---------------- events ---------------- */
function setLang(l){ lang=l; try{localStorage.setItem("nohru-lang",l)}catch(e){} renderAll(); }
$("#lang-es").onclick=()=>setLang("es"); $("#lang-en").onclick=()=>setLang("en");
$("#filters").addEventListener("click",e=>{
  const b=e.target.closest("button"); if(!b) return;
  if(b.dataset.clear){ skillFilter=null; } else { filter=b.dataset.f; skillFilter=null; }
  renderFilters(); applyFilter();
});
$("#skills").addEventListener("click",e=>{
  const b=e.target.closest(".skill"); if(!b) return;
  skillFilter=b.dataset.skill; renderFilters(); applyFilter();
  document.getElementById("proyectos").scrollIntoView();
});
$("#grid").addEventListener("click",e=>{ const c=e.target.closest(".card"); if(c) openSheet(+c.dataset.i); });
$("#grid").addEventListener("mouseover",e=>{ const im=e.target.closest(".card")?.querySelector("img[data-hover]"); if(im) im.src=im.dataset.hover; });
$("#grid").addEventListener("mouseout",e=>{ const c=e.target.closest(".card"); if(c && !c.contains(e.relatedTarget)){ const im=c.querySelector("img[data-hover]"); if(im) im.src=im.dataset.still; }});
$("#timeline").addEventListener("click",e=>{ const b=e.target.closest("[data-open]"); if(b) openSheet(P.findIndex(p=>p.id===b.dataset.open)); });
document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",()=>{
  const el=document.getElementById(b.dataset.copy); const txt=el.textContent.trim();
  const done=()=>{ b.textContent=t("ct.copied"); b.classList.add("ok"); setTimeout(()=>{b.textContent=t("ct.copy"); b.classList.remove("ok")},1800); };
  const fallback=()=>{ const r=document.createRange(); r.selectNodeContents(el); const s=getSelection(); s.removeAllRanges(); s.addRange(r); };
  try{ navigator.clipboard.writeText(txt).then(done,fallback); }catch(err){ fallback(); }
}));

/* ---------------- design sheet ---------------- */
const dlg = $("#sheet"); let cur = 0; const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
dlg.addEventListener("close",()=>{ $("#ds-body").innerHTML=""; });
function loopSVG(steps){
  const W=380,H=300,cx=W/2,cy=H/2,n=steps.length,r=104;
  const pts = steps.map((s,i)=>{ const a=-Math.PI/2 + i*2*Math.PI/n; return [cx+r*Math.cos(a)*1.12, cy+r*Math.sin(a)]; });
  let arcs="";
  for(let i=0;i<n;i++){
    const a1=-Math.PI/2+i*2*Math.PI/n+0.32, a2=-Math.PI/2+(i+1)*2*Math.PI/n-0.32;
    const x1=cx+r*Math.cos(a1)*1.12,y1=cy+r*Math.sin(a1),x2=cx+r*Math.cos(a2)*1.12,y2=cy+r*Math.sin(a2);
    arcs+=`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${(r*1.12).toFixed(1)} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="var(--ink-faint)" stroke-width="1.5" stroke-dasharray="4 4" marker-end="url(#ah)"/>`;
  }
  const nodes = pts.map(([x,y],i)=>`<g class="ln" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-62" y="-17" width="124" height="34" rx="4" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><text text-anchor="middle" dy="4.5" font-family="IBM Plex Sans, system-ui, sans-serif" font-size="12.5" font-weight="600" fill="var(--ink)">${esc(steps[i])}</text><circle cx="-62" cy="-17" r="9" fill="var(--accent)"/><text x="-62" y="-13" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--paper)">${i+1}</text></g>`).join("");
  const motion = matchMedia("(prefers-reduced-motion: reduce)").matches ? "" :
    `<circle r="5" fill="var(--accent)"><animateMotion dur="${n*1.6}s" repeatCount="indefinite" path="M${cx} ${cy-r} A${r*1.12} ${r} 0 1 1 ${cx-0.01} ${cy-r}"/></circle>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(steps.join(" → "))}"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink-faint)"/></marker></defs><ellipse cx="${cx}" cy="${cy}" rx="${r*1.12}" ry="${r}" fill="none" stroke="var(--grid-strong)" stroke-width="1"/>${arcs}${motion}${nodes}<text x="${cx}" y="${cy+5}" text-anchor="middle" font-family="Kalam, cursive" font-size="16" fill="var(--accent)">loop</text></svg>`;
}
function onepagerHTML(o){
  const st = o.stats.map(([n,l,d])=>`<div class="op-stat"><b>${esc(n)}</b><span>${esc(l)}</span><p>${esc(d)}</p></div>`).join("");
  const steps = o.steps.map(([h,d],i)=>`<li><b>${i+1}. ${esc(h)}</b><span>${esc(d)}</span></li>`).join("");
  const blocks = o.blocks.map(([h,d])=>`<div class="op-block"><h5>${esc(h)}</h5><p>${esc(d)}</p></div>`).join("");
  return `<section class="op" id="pitch1"><h4>${esc(t("ds.pitch1"))}</h4>
    <div class="op-page"><p class="op-kick mono">${esc(o.kicker)}</p><h3 class="op-hook">${esc(o.hook)}</h3><p class="op-lead">${esc(o.lead)}</p>
      <div class="op-stats">${st}</div>
      <h5 class="op-h">${esc(o.stepsH)}</h5><ol class="op-steps">${steps}</ol>
      <div class="op-blocks">${blocks}</div>
      <blockquote class="op-quote"><p>${esc(o.quote)}</p><cite class="mono">${esc(o.quoteBy)}</cite></blockquote>
      <p class="op-tech mono">${esc(o.tech)}</p></div></section>`;
}
function mountPlayer(box, pl, title){
  const e = pl.embed;
  box.innerHTML = `<div class="playframe" style="aspect-ratio:${e.w}/${e.h};max-width:${e.w}px"><iframe src="https://itch.io/embed-upload/${e.id}?dark=true" title="${esc(title)}" allow="fullscreen; autoplay; gamepad; clipboard-write" allowfullscreen loading="eager"></iframe></div>
    <p class="playnote">${esc(t("ds.playnote"))}</p>`;
}
function openSheet(i, keep){
  cur=(i+P.length)%P.length; const p=P[cur];
  $("#ds-crumb").textContent = `${t("ds.spec")} · ${String(cur+1).padStart(2,"0")}/${String(P.length).padStart(2,"0")} · ${p.title}`;
  const links = [];
  if(p.links.play) links.push(`<a class="btn primary" href="${p.links.play}" target="_blank" rel="noopener">${esc(t("ds.play"))}</a>`);
  if(p.links.itch) links.push(`<a class="btn primary" href="${p.links.itch}" target="_blank" rel="noopener">${esc(t("ds.itch"))}</a>`);
  if(p.links.site) links.push(`<a class="btn primary" href="${p.links.site}" target="_blank" rel="noopener">${esc(t("ds.site"))}</a>`);
  const d = DESIGN[p.id];
  const spec = [["sp.ctx",L(p.ctx)],["sp.plat",L(p.plat)],["sp.status",L(STATUS[p.status])]];
  if(p.rating) spec.push(["sp.rating","★ "+p.rating]);
  $("#ds-body").innerHTML = `
    ${(PLAY[p.id]&&PLAY[p.id].embed)?`<div class="playbox" id="playbox">${p.banner?`<img class="ds-banner" src="${p.banner}" alt="" style="object-position:${p.bannerPos||"center"}">`:""}<button type="button" class="play-go" id="play-go"><span aria-hidden="true">▶</span> ${esc(t("ds.playhere"))}</button></div>`:(p.banner?`<img class="ds-banner" src="${p.banner}" alt="" style="object-position:${p.bannerPos||"center"}">`:"")}
    <div class="ds-title"><h2 id="ds-title">${esc(p.title)}</h2><span class="stamp${p.status==="done"||p.status==="finished"?" done":""}" style="position:static">${esc(L(STATUS[p.status]))}</span></div>
    <p class="ds-hook">${esc(L(d.hook))}</p>
    <div class="tags"><span class="tag-role">${esc(L(p.role))}</span><span>${esc(L(d.size))}</span><span>${esc(p.engine)}</span><span>${esc(L(p.genre))}</span></div>
    <div class="ds-grid">
      <div>
        <h4>${esc(t("ds.did"))}</h4><ul class="did">${L(d.design).map(f=>`<li>${esc(f)}</li>`).join("")}</ul>
        <h4>${esc(t("ds.loop"))}</h4><div class="loopbox">${loopSVG(L(p.loop))}</div>
      </div>
      <div>
        <div class="gallery">${p.shots.length?`<img class="main" id="g-main" src="${p.shots[0]}" alt="${esc(p.title)}">`:sketchHTML(p)}
          ${p.shots.length>1?`<div class="thumbs">${p.shots.map((s,k)=>`<button type="button" data-src="${s}" aria-current="${k===0}" aria-label="${k+1}"><img src="${s}" alt=""></button>`).join("")}</div>`:""}
        </div>
        ${(PLAY[p.id]&&PLAY[p.id].clips)?`<h4>${esc(t("ds.clips"))}</h4><div class="clips">${PLAY[p.id].clips.map(c=>`<video src="${c}.mp4" poster="${c}.jpg" muted loop playsinline preload="metadata" ${reduce?"controls":"autoplay"} aria-label="${esc(p.title)} · gameplay"></video>`).join("")}</div>`:""}
        <dl class="spec">${spec.map(([k,v])=>`<dt>${esc(t(k))}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
        <div class="links">${links.join("")}</div>
      </div>
    </div>
    ${ONEPAGER[p.id]?onepagerHTML(ONEPAGER[p.id][lang]):""}`;
  const pgo=$("#play-go"); if(pgo) pgo.onclick=()=>mountPlayer($("#playbox"), PLAY[p.id], p.title);
  $("#ds-body").querySelectorAll(".thumbs button").forEach(b=>b.addEventListener("click",()=>{
    $("#g-main").src=b.dataset.src; $("#ds-body").querySelectorAll(".thumbs button").forEach(x=>x.setAttribute("aria-current", x===b));
  }));
  if(!keep) $("#ds-body").scrollTop=0;
  if(!dlg.open){ try{ dlg.showModal(); }catch(e){ dlg.setAttribute("open",""); } }
}
$("#ds-close").onclick=()=>dlg.close();
$("#ds-prev").onclick=()=>openSheet(cur-1);
$("#ds-next").onclick=()=>openSheet(cur+1);
dlg.addEventListener("click",e=>{ if(e.target===dlg) dlg.close(); });
dlg.addEventListener("keydown",e=>{ if(e.key==="ArrowRight") openSheet(cur+1); if(e.key==="ArrowLeft") openSheet(cur-1); });

renderAll();

function renderGallery(){
  if(!V.gallery) return;
  document.getElementById("tools").innerHTML = V.tools.map(x=>`<li>${esc(L(x))}</li>`).join("");
  const fig = g=>{
    const cap = `<figcaption class="mono">${esc(L(g.cat))}</figcaption>`;
    return g.type==="video"
      ? `<figure><video controls preload="metadata" playsinline poster="${g.poster}" src="${g.src}" aria-label="${esc(L(g.cat))}"></video>${cap}</figure>`
      : `<figure><a href="${g.src}" target="_blank" rel="noopener"><img src="${g.src}" alt="${esc(L(g.cat))}" loading="lazy"></a>${cap}</figure>`;
  };
  document.getElementById("gallery").innerHTML = ART_GROUPS.map(G=>{
    const it = ART.filter(g=>g.g===G.id); if(!it.length) return "";
    return `<section class="artgroup" id="g-${G.id}"><h3>${esc(L(G.t))}</h3><p>${esc(L(G.d))}</p><div class="artgrid">${it.map(fig).join("")}</div></section>`;
  }).join("");
}
renderGallery(); buildCollage();
/* hero collage */
$("#areas-box").addEventListener("click",e=>{ const b=e.target.closest("[data-open]"); if(!b) return; openSheet(P.findIndex(p=>p.id===b.dataset.open)); if(b.dataset.op){ const o=document.getElementById("pitch1"); if(o) o.scrollIntoView(); } });
$("#collage").addEventListener("click",e=>{ const g=e.target.closest("[data-goto]"); if(g){ document.getElementById(g.dataset.goto).scrollIntoView(); return; } const b=e.target.closest("[data-open]"); if(b) openSheet(P.findIndex(p=>p.id===b.dataset.open)); });
})();
