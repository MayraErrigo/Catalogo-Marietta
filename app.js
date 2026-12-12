/* =====================================================
   LÓGICA DEL CATÁLOGO DE MARIETTA PASTAS
   Carta, buscador, pestañas, horarios, consultas por
   WhatsApp y menú. Los datos están en datos.js.
===================================================== */
{
const N = NEGOCIO, $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = new Intl.NumberFormat("es-AR", {style:"currency", currency:"ARS", maximumFractionDigits:0});
const money = n => fmt.format(n).replace(/\s/g, " ");
const wa = t => "https://wa.me/" + N.whatsapp + (t ? "?text=" + encodeURIComponent(t) : "");
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const isNum = n => typeof n === "number";

/* ---------- Abierto / cerrado ---------- */
const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const now = new Date(), today = now.getDay(), nowM = now.getHours() * 60 + now.getMinutes();
const dayNames = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const turnosDe = d => (N.horarios.find(h => h.nums.includes(d)) || {turnos: []}).turnos;
const st = (() => {
  const t = turnosDe(today), open = t.find(([a, b]) => nowM >= mins(a) && nowM < mins(b));
  if (open) return {on: true, corto: `Abierto · hasta ${open[1]}`, largo: `Abierto ahora, hasta las ${open[1]}`};
  const later = t.find(([a]) => mins(a) > nowM);
  if (later) return {on: false, corto: `Abre a las ${later[0]}`, largo: `Cerrado ahora · abre hoy a las ${later[0]}`};
  for (let i = 1; i <= 7; i++) { const d = (today + i) % 7, n = turnosDe(d);
    if (n.length) { const cuando = i === 1 ? "mañana" : "el " + dayNames[d]; return {on: false, corto: `Abre ${cuando} ${n[0][0]}`, largo: `Cerrado ahora · abre ${cuando} a las ${n[0][0]}`}; } }
  return {on: false, corto: "Ver horarios", largo: "Consultá nuestros horarios"};
})();
const dot = `<i class="dot ${st.on ? "" : "off"}"></i>`;
$("#navStatus").innerHTML = dot + esc(st.corto);
$("#status").innerHTML = dot + esc(st.largo);
$("#heroMeta").innerHTML = `<b>${esc(st.largo)}</b> · ${esc(N.direccion)}`;
$("#hours").innerHTML = N.horarios.map(h => `<div class="hrow ${h.nums.includes(today) ? "today" : ""}"><b>${esc(h.dias)}</b><span>${h.turnos.map(t => esc(t[0] + " a " + t[1] + " hs")).join("<br>")}</span></div>`).join("");

/* ---------- Accesos rápidos ---------- */
const deCat = id => PRODUCTOS.filter(p => p.categoria === id);
const muestra = id => { const l = deCat(id), n = l.length === 1 ? [...new Set(l[0].grupos[0].items.map(i => i.nombre.replace(/\s(chica|grande)$/i, "")))] : l.map(p => p.nombre.replace(/^combo\s+/i, ""));
  return n.slice(0, 3).join(", ").toLowerCase() + (n.length > 3 ? "…" : ""); };
$("#tiles").innerHTML = CATEGORIAS.map(c => `<a class="tile" href="#cat-${esc(c.id)}">
  <div class="ph">${c.foto ? `<img src="${esc(c.foto)}" alt="" data-fb="${esc(c.nombre)}">` : `<i>${esc(c.nombre)}</i>`}</div>
  <div class="tx"><b>${esc(c.nombre)}</b><small>${esc(c.frase)}</small><span>${esc(muestra(c.id))} →</span></div></a>`).join("");
sinFoto($("#tiles"));
$("#catbar").innerHTML = CATEGORIAS.map(c => `<a class="chip" href="#cat-${esc(c.id)}" data-c="${esc(c.id)}">${esc(c.nombre)}</a>`).join("");

/* ---------- Carta ---------- */
const items = p => p.grupos.flatMap(g => g.items);
const priceLabel = p => {
  if (isNum(p.precioKilo)) return {txt: money(p.precioKilo) + "\u00a0/ kg", soft: false};
  const ps = items(p).flatMap(i => [i.precio, ...Object.values(i.precios || {})]).concat((p.opciones || []).map(o => o.precio)).filter(isNum);
  if (ps.length) return {txt: (ps.length > 1 && Math.min(...ps) !== Math.max(...ps) ? "desde " : "") + money(Math.min(...ps)), soft: false};
  return {txt: p.precioTexto || "Precio a consultar", soft: true};
};
let q = "";
/* ---------- Selección de sabores y mensaje ---------- */
const sel = {};
let modelo = null;
const elegidos = id => sel[id] || (sel[id] = new Set());
const askLabel = id => { const p = PRODUCTOS.find(x => x.id === id), n = elegidos(id).size;
  if (p && p.opciones) return n ? "Consultar ✓ ↗" : "Consultar ↗";
  if (p && p.grupos.length === 2) return n && (p.grupos[0].items.length > 1 || [...elegidos(id)].some(k => k.startsWith("1:"))) ? "Consultar ✓ ↗" : "Consultar ↗";
  return n ? `Consultar (${n}) ↗` : "Consultar ↗"; };
const lista = a => a.length > 1 ? a.slice(0, -1).join(", ") + " y " + a.at(-1) : a[0];
function mensaje(p, nombre) {
  if (p.opciones) {
    const k = [...elegidos(p.id)][0], op = k !== undefined ? p.opciones[+k.split(":")[1]] : (p.opciones.length === 1 ? p.opciones[0] : null);
    return `¡${N.saludo || "Hola Marietta"}!${nombre ? " Te habla " + nombre + "." : ""} Quería consultarte por el ${p.nombre.toLowerCase().replace(/^combo /, "combo de ")}${op ? " " + op.nombre.toLowerCase() : ""}.`;
  }
  const porGrupo = p.grupos.map((g, gi) => g.items.filter((_, ii) => elegidos(p.id).has(gi + ":" + ii)).map(i => i.nombre.toLowerCase()));
  if (p.grupos.length > 1 && p.grupos[0].items.length === 1 && !porGrupo[0].length) porGrupo[0] = [p.grupos[0].items[0].nombre.toLowerCase()];
  const [primero, ...resto] = porGrupo, otros = resto.flat();
  let que = p.nombre.toLowerCase();
  if (p.grupos.length === 1 && primero.length) que += " de " + lista(primero);
  else if (p.grupos.length > 1) { if (primero.length) que += " de " + lista(primero); if (otros.length) que += " (" + lista(otros) + ")"; }
  const marcados = p.grupos.flatMap((g, gi) => g.items.filter((_, ii) => elegidos(p.id).has(gi + ":" + ii)));
  let sinPrecio = marcados.some(i => !isNum(i.precio));
  if (p.grupos.length === 2) {
    const sb = p.grupos[0].items[[...elegidos(p.id)].filter(k => k.startsWith("0:")).map(k => +k.split(":")[1])[0] ?? (p.grupos[0].items.length === 1 ? 0 : -1)];
    const tk = [...elegidos(p.id)].find(k => k.startsWith("1:")), t = tk ? p.grupos[1].items[+tk.split(":")[1]] : null;
    const v = t ? (sb && sb.precios && sb.precios[norm(t.nombre)] !== undefined ? sb.precios[norm(t.nombre)] : t.precio) : null;
    sinPrecio = !isNum(v) && marcados.length > 0;
  }
  if (modelo && modelo.id === p.id) { que += ` (modelo “${modelo.nombre.toLowerCase()}”)`; sinPrecio = false; }
  return `¡${N.saludo || "Hola Marietta"}!${nombre ? " Te habla " + nombre + "." : ""} Quería consultarte ${sinPrecio ? "el precio de" : "por"} ${que}.`;
}
function comboHTML(p) {
  const pr = priceLabel(p), sel = elegidos(p.id);
  return `<article class="item combo" id="p-${esc(p.id)}">
    <div class="ihead"><h4>${esc(p.nombre)}</h4><span class="price">${esc(pr.txt)}</span></div>
    <span class="fmt">${esc(p.formato)}</span>
    <div class="cops">${p.opciones.map((o, i) => `<button type="button" class="cop" data-k="0:${i}" aria-pressed="${sel.has("0:" + i)}">
      <span class="cop-h"><b>${esc(o.nombre)}</b><span class="cop-p">${isNum(o.precio) ? money(o.precio) : "Consultar"}</span></span>
      <span class="cop-i">${o.incluye.map(x => `<span>${esc(x)}</span>`).join("")}</span></button>`).join("")}</div>
    <div class="ifoot">
      <details class="more"><summary>Más info</summary><div class="in"><p>${esc(p.descripcion)}</p></div></details>
      <button type="button" class="ask" data-ask="${esc(p.id)}">${askLabel(p.id)}</button>
    </div>
  </article>`;
}
function itemHTML(p) {
  if (p.opciones) return comboHTML(p);
  const pr = priceLabel(p), hit = i => q && norm(i.nombre).includes(q);
  const corto = i => i.detalle && i.detalle.length <= 22;
  const boton = (i, gi, ii, txt) => `<button type="button" class="opt ${hit(i) ? "hit" : ""}" data-k="${gi}:${ii}" aria-pressed="${elegidos(p.id).has(gi + ":" + ii)}" aria-label="${esc(i.nombre)}">${txt}</button>`;
  const esTabla = () => false;
  const pasos = p.grupos.length === 2;
  if (pasos) {
    const [g0, g1] = p.grupos, sel = elegidos(p.id);
    if (g0.items.length === 1) sel.add("0:0");
    const si = [...sel].filter(k => k.startsWith("0:")).map(k => +k.split(":")[1])[0];
    const sabor = si === undefined ? null : g0.items[si];
    const precioDe = (sb, t) => { const v = sb && sb.precios ? sb.precios[norm(t.nombre)] : undefined; return v !== undefined ? v : t.precio; };
    const nombreDe = t => { const a = norm(t.titulo); return a.startsWith("sabor") || a.startsWith("variedad") ? "el sabor" : a.startsWith("tamano") ? "el tamaño" : "la " + t.titulo.toLowerCase(); };
    const hayPreciosPorSabor = g0.items.some(i => i.precios);
    const paso1 = g0.items.length === 1
      ? `<p class="unico"><span>${esc(g0.titulo.replace(/es$/, "").replace(/s$/, ""))}:</span> ${esc(g0.items[0].nombre)}</p>`
      : `<div class="paso"><em><b>1</b> Elegí ${nombreDe(g0)}</em><div>${g0.items.map((i, ii) => boton(i, 0, ii, esc(i.nombre))).join("")}</div></div>`;
    const n2 = g0.items.length === 1 ? "" : "<b>2</b> ";
    const paso2 = `<div class="paso"><em>${n2}Elegí ${nombreDe(g1)}</em><div>${g1.items.map((t, ii) => {
        let v = precioDe(sabor, t), txt = esc(t.nombre) + (corto(t) ? ` <small>· ${esc(t.detalle.toLowerCase())}</small>` : "");
        if (!sabor && hayPreciosPorSabor) { const vs = g0.items.map(sb => precioDe(sb, t)).filter(isNum); v = vs.length ? Math.min(...vs) : null; if (isNum(v)) txt += ` <b class="desde">desde ${money(v)}</b>`; }
        else if (isNum(v)) txt += ` <b>${money(v)}</b>`;
        const noHay = sabor && hayPreciosPorSabor && sabor.precios && sabor.precios[norm(t.nombre)] === null;
        return noHay ? `<span class="opt off">${esc(t.nombre)} <small>· no hay</small></span>` : boton(t, 1, ii, txt);
      }).join("")}</div>${!sabor && hayPreciosPorSabor ? `<p class="pnote">Elegí un sabor para ver su precio.</p>` : ""}</div>`;
    var gruposPasos = paso1 + paso2;
  }
  const tabla = (g, gi) => { const filas = new Map();
    g.items.forEach((i, ii) => { const [, base, t] = i.nombre.match(/^(.*)\s(chica|grande)$/i); if (!filas.has(base)) filas.set(base, {}); filas.get(base)[t.toLowerCase()] = [i, ii]; });
    return `<table class="tam"><thead><tr><th>Sabor</th><th>Chica</th><th>Grande</th></tr></thead><tbody>${[...filas].map(([base, f]) => `<tr><td>${esc(base)}</td>${["chica", "grande"].map(t => `<td>${f[t] ? boton(f[t][0], gi, f[t][1], isNum(f[t][0].precio) ? money(f[t][0].precio) : "Consultar") : `<span class="nd">—</span>`}</td>`).join("")}</tr>`).join("")}</tbody></table>`; };
  const grupos = pasos ? gruposPasos : p.grupos.map((g, gi) => esTabla(g) ? tabla(g, gi) : `<div class="grp">${p.grupos.length > 1 ? `<em>${esc(g.titulo)}</em>` : ""}<div>${g.items.map((i, ii) =>
    `<button type="button" class="opt ${hit(i) ? "hit" : ""}" data-k="${gi}:${ii}" aria-pressed="${elegidos(p.id).has(gi + ":" + ii)}">${esc(i.nombre)}${corto(i) ? ` <small>· ${esc(i.detalle.toLowerCase())}</small>` : ""}${isNum(i.precio) ? ` <b>${money(i.precio)}</b>` : ""}</button>`).join("")}</div></div>`).join("");
  const largos = items(p).filter(i => i.detalle && !corto(i));
  return `<article class="item${pasos ? " pasos" : ""}" id="p-${esc(p.id)}">
    <div class="ihead"><h4>${esc(p.nombre)}</h4><span class="price ${pr.soft ? "soft" : ""}">${esc(pr.txt)}</span></div>
    <span class="fmt">${esc(p.formato)}</span>
    ${grupos}
    ${p.nota ? `<p class="nota-p">${esc(p.nota)}</p>` : ""}
    ${p.fotos && p.fotos.length ? `<div class="galeria"><em>Modelos de referencia · tocá para ver</em><div>${p.fotos.map((f, i) => { const src = typeof f === "string" ? f : f.foto, nom = typeof f === "string" ? "Modelo " + (i + 1) : f.nombre;
      return `<button type="button" class="gfoto" data-foto="${esc(src)}" data-nombre="${esc(nom)}" data-prod="${esc(p.id)}" aria-label="Ver ${esc(nom)} más grande"><img src="${esc(src)}" alt="Picada ${esc(nom.toLowerCase())}"><span>${esc(nom)}</span></button>`; }).join("")}</div></div>` : ""}
    ${p.aviso ? (p.avisoIr ? `<button type="button" class="aviso" data-ir="${esc(p.avisoIr)}">★ ${esc(p.aviso)} →</button>` : `<a class="aviso" href="https://instagram.com/${esc(N.instagram)}" target="_blank" rel="noopener">★ ${esc(p.aviso)} ↗</a>`) : ""}
    <div class="ifoot">
      <details class="more"><summary>Más info</summary><div class="in">
        <p>${esc(p.descripcion)}</p>
        ${largos.map(i => `<p><b>${esc(i.nombre)}:</b> ${esc(i.detalle)}</p>`).join("")}
        ${p.sugerencia ? `<p class="rec"><b>Va bien:</b> ${esc(p.sugerencia)}</p>` : ""}
      </div></details>
      <button type="button" class="ask" data-ask="${esc(p.id)}">${askLabel(p.id)}</button>
    </div>
  </article>`;
}
let cat = CATEGORIAS[0].id;
const coincide = p => !q || norm(p.nombre + " " + p.descripcion + " " + items(p).map(i => i.nombre).join(" ") + " " + (p.opciones || []).flatMap(o => o.incluye).join(" ")).includes(q);
function seccion(c, list) {
  return `<section class="cat" id="cat-${esc(c.id)}"><div class="cat-h">${c.foto ? `<img src="${esc(c.foto)}" alt="" data-fb="">` : ""}<div><h3>${esc(c.nombre)}</h3><p>${esc(c.frase)}</p></div></div>
    <div class="items">${list.map(itemHTML).join("")}</div></section>`;
}
function sinFoto(root) {
  root.querySelectorAll("img[data-fb]").forEach(im => {
    const fb = () => { if (im.dataset.fb) { const i = document.createElement("i"); i.textContent = im.dataset.fb; im.replaceWith(i); } else im.remove(); };
    if (im.complete && !im.naturalWidth) fb(); else im.addEventListener("error", fb, {once: true});
  });
}
function render(animar) {
  const menu = $("#menu");
  $("#cartaZona").classList.toggle("buscando", !!q);
  document.querySelectorAll("#catbar .chip").forEach(ch => ch.classList.toggle("on", !q && ch.dataset.c === cat));
  if (q) {
    const partes = CATEGORIAS.map(c => [c, deCat(c.id).filter(coincide)]).filter(([, l]) => l.length);
    const total = partes.reduce((n, [, l]) => n + l.length, 0);
    menu.innerHTML = total
      ? `<p class="found">${total} ${total === 1 ? "producto" : "productos"} con “${esc($("#q").value.trim())}”</p>` + partes.map(([c, l]) => seccion(c, l)).join("")
      : `<div class="empty">No encontramos “${esc($("#q").value)}”. Probá con otro sabor o <a href="${esc(wa("Hola Marietta! ¿Tienen " + $("#q").value + "?"))}" target="_blank" rel="noopener">preguntanos por WhatsApp</a>.</div>`;
  } else {
    const i = CATEGORIAS.findIndex(c => c.id === cat), c = CATEGORIAS[i], sig = CATEGORIAS[(i + 1) % CATEGORIAS.length];
    menu.innerHTML = seccion(c, deCat(c.id)) +
      `<div class="next"><button type="button" data-ir="${esc(sig.id)}">${i === CATEGORIAS.length - 1 ? "Volver a" : "Seguir con"} <b>${esc(sig.nombre)}</b> →</button></div>`;
  }
  sinFoto(menu);
  if (animar) { menu.classList.remove("swap"); void menu.offsetWidth; menu.classList.add("swap"); }
}
function irA(id) {
  cat = id;
  if (q) { q = ""; $("#q").value = ""; }
  render(true);
  const y = $("#menu").getBoundingClientRect().top + scrollY - nav.offsetHeight - $("#catbarWrap").offsetHeight - 8;
  scrollTo({top: Math.max(0, y), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  const ch = document.querySelector(`#catbar .chip[data-c="${id}"]`); if (ch) $("#catbar").scrollTo({left: ch.offsetLeft - 16, behavior: "smooth"});
}
const subirBuscador = () => { if (innerWidth > 760) return;
  const y = $("#q").getBoundingClientRect().top + scrollY - nav.offsetHeight - 10;
  if (Math.abs(scrollY - y) > 4) scrollTo({top: y, behavior: "smooth"}); };
$("#q").addEventListener("focus", subirBuscador);
$("#q").addEventListener("input", e => { q = norm(e.target.value.trim()); render(); subirBuscador(); });
const sheet = $("#sheet"); let actual = null, editado = false;
const guardado = () => { try { return localStorage.getItem("marietta-nombre") || ""; } catch { return ""; } };
const actualizarLink = () => $("#cGo").href = wa($("#cMsg").value.trim());
function abrir(id) {
  actual = PRODUCTOS.find(p => p.id === id); if (!actual) return;
  editado = false; $("#cName").value = guardado();
  $("#cMsg").value = mensaje(actual, $("#cName").value.trim()); actualizarLink();
  sheet.classList.add("open"); ($("#cName").value ? $("#cGo") : $("#cName")).focus();
}
const cerrar = () => { sheet.classList.remove("open"); $("#visor").classList.remove("open"); };
$("#visor").addEventListener("click", e => {
  if (e.target.closest("#visorAsk")) { const b = $("#visorAsk"); $("#visor").classList.remove("open"); modelo = {id: b.dataset.prod, nombre: b.dataset.nombre}; abrir(b.dataset.prod); return; }
  if (!e.target.closest("#visorImg, .visor-pie")) $("#visor").classList.remove("open"); });
$("#menu").addEventListener("click", e => {
  const o = e.target.closest(".opt");
  const co = e.target.closest(".cop");
  if (co) { const card = co.closest(".item"), id = card.id.slice(2), set = elegidos(id), k = co.dataset.k, tenia = set.has(k);
    set.clear(); if (!tenia) set.add(k);
    card.querySelectorAll(".cop").forEach(b => b.setAttribute("aria-pressed", set.has(b.dataset.k)));
    card.querySelector(".ask").textContent = askLabel(id); return; }
  if (o && o.dataset.k) { const card = o.closest(".item"), id = card.id.slice(2), set = elegidos(id), k = o.dataset.k;
    if (card.classList.contains("pasos")) {
      const g = k.split(":")[0], tenia = set.has(k);
      [...set].filter(x => x.startsWith(g + ":")).forEach(x => set.delete(x));
      if (!tenia) set.add(k);
      if (g === "0") { const prod = PRODUCTOS.find(x => x.id === id), sb = prod.grupos[0].items[+k.split(":")[1]];
        [...set].filter(x => x.startsWith("1:")).forEach(x => { const t = prod.grupos[1].items[+x.split(":")[1]]; if (sb && sb.precios && sb.precios[norm(t.nombre)] === null) set.delete(x); }); }
      const abierto = card.querySelector("details")?.open;
      card.outerHTML = itemHTML(PRODUCTOS.find(x => x.id === id));
      const nuevo = document.getElementById("p-" + id); if (abierto) nuevo.querySelector("details").open = true;
      nuevo.querySelector(`.opt[data-k="${k}"]`)?.focus({preventScroll: true});
      return; }
    set.has(k) ? set.delete(k) : set.add(k); o.setAttribute("aria-pressed", set.has(k));
    card.querySelector(".ask").textContent = askLabel(id); return; }
  const gf = e.target.closest("[data-foto]");
  if (gf) { $("#visorImg").src = gf.dataset.foto; $("#visorImg").alt = gf.querySelector("img").alt;
    $("#visorNom").textContent = gf.dataset.nombre; $("#visorAsk").dataset.prod = gf.dataset.prod; $("#visorAsk").dataset.nombre = gf.dataset.nombre;
    $("#visor").classList.add("open"); $("#visorX").focus(); return; }
  const a = e.target.closest("[data-ask]"); if (a) { modelo = null; abrir(a.dataset.ask); }
});
$("#cName").addEventListener("input", () => {
  const n = $("#cName").value.trim(); try { localStorage.setItem("marietta-nombre", n); } catch {}
  $("#fName").value = n; if (typeof upd === "function") upd();
  if (!editado && actual) $("#cMsg").value = mensaje(actual, n); actualizarLink();
});
$("#cMsg").addEventListener("input", () => { editado = true; actualizarLink(); });
$("#cGo").addEventListener("click", () => setTimeout(cerrar, 300));
$("#cCancel").addEventListener("click", cerrar);
sheet.addEventListener("click", e => { if (e.target === sheet) cerrar(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrar(); });

/* ---------- Enlaces internos: llevar justo a la sección ---------- */
document.addEventListener("click", e => {
  const ir = e.target.closest("[data-ir]"); if (ir) { irA(ir.dataset.ir); return; }
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const h = a.getAttribute("href");
  if (h.startsWith("#cat-")) { e.preventDefault(); irA(h.slice(5)); return; }
  const t = document.getElementById(a.getAttribute("href").slice(1)); if (!t) return;
  e.preventDefault();
  const extra = 0;
  const y = t.getBoundingClientRect().top + scrollY - nav.offsetHeight - extra - 8;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  scrollTo({top: Math.max(0, y), behavior: reduce ? "auto" : "smooth"});
});
/* ---------- Botón flotante: solo cuando el del inicio ya no se ve ---------- */
let fabPend = false;
const fabCheck = () => { fabPend = false;
  const hero = $("#heroWa").getBoundingClientRect(), zona = $("#cartaZona").getBoundingClientRect();
  const enCarta = zona.top < innerHeight * .6 && zona.bottom > innerHeight * .4;
  const ver = hero.bottom < 0 && !enCarta;
  $("#fab").classList.toggle("ver", ver); $("#fab").tabIndex = ver ? 0 : -1; };
addEventListener("scroll", () => { if (!fabPend) { fabPend = true; requestAnimationFrame(fabCheck); } }, {passive: true});
addEventListener("resize", fabCheck); fabCheck();
const burger = $("#burger");
const menuAbierto = v => { $("#nav").classList.toggle("abierto", v); burger.setAttribute("aria-expanded", v); burger.setAttribute("aria-label", v ? "Cerrar menú" : "Abrir menú"); };
burger.addEventListener("click", () => menuAbierto(!$("#nav").classList.contains("abierto")));
$("#menuNav").addEventListener("click", e => { if (e.target.closest("a")) menuAbierto(false); });
document.addEventListener("click", e => { if (!e.target.closest("#nav")) menuAbierto(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") menuAbierto(false); });
const nav = $("#nav"), setNav = () => document.documentElement.style.setProperty("--navh", nav.offsetHeight + "px");
const navRo = new ResizeObserver(setNav); navRo.observe(nav);

/* ---------- Contacto ---------- */
["#addr"].forEach(s => $(s).textContent = N.direccion);
$("#mapBtn").href = N.mapa;
const hola = wa("Hola Marietta! Quería hacer una consulta.");
["#navWa", "#heroWa", "#lWa", "#fab"].forEach(s => $(s).href = hola);
$("#waTxt").textContent = N.whatsappVisible;
$("#lIg").href = "https://instagram.com/" + N.instagram; $("#igTxt").textContent = "@" + N.instagram;
$("#fProd").insertAdjacentHTML("beforeend", PRODUCTOS.map(p => `<option>${esc(p.nombre)}</option>`).join(""));
const upd = () => {
  const n = $("#fName").value.trim(), p = $("#fProd").value, m = $("#fMsg").value.trim();
  $("#fSend").href = wa(`Hola Marietta!${n ? " Soy " + n + "." : ""}${p ? " Quería consultar por " + p.toLowerCase() + "." : ""}${m ? " " + m : ""}`);
};
$("#fName").value = guardado();
$("#fName").addEventListener("input", () => { try { localStorage.setItem("marietta-nombre", $("#fName").value.trim()); } catch {} });
$("#form").addEventListener("input", upd); $("#form").addEventListener("submit", e => e.preventDefault()); upd();
$("#stripText").innerHTML = Array(2).fill(["Desde nuestra cocina a tu mesa", N.eslogan, "Pastas artesanales", "Empresa familiar"].map(t => `<span>${esc(t)}</span><b>•</b>`).join("")).join("");

render();

/* ---------- Ocasiones especiales ---------- */
if (typeof OCASIONES !== "undefined" && $("#ocasiones")) {
  $("#ocasiones").innerHTML = OCASIONES.map(o => `<article class="oca">
    ${o.foto ? `<img src="${esc(o.foto)}" alt="" loading="lazy">` : ""}
    <div class="oca-t"><h3>${esc(o.nombre)}</h3><p>${esc(o.texto)}</p>
    <a class="btn gold" href="${esc(wa(`¡${N.saludo || "Hola Marietta"}! ${o.mensaje}`))}" target="_blank" rel="noopener">Consultar ↗</a></div>
  </article>`).join("");
}

/* ---------- Especial fiestas ---------- */
if (typeof FIESTAS !== "undefined" && FIESTAS.activo && new Date() < new Date(FIESTAS.hasta + "T00:00:00")) {
  const F = FIESTAS;
  $("#avisoTxt").textContent = F.aviso; $("#avisoTop").classList.add("on");
  $("#fiTitulo").innerHTML = esc(F.titulo).replace(/(para .*)$/, "<em>$1</em>");
  $("#fiBajada").textContent = F.bajada;
  $("#fiGrid").innerHTML = F.productos.map(p => `<article class="fi-card">
    <img src="${esc(p.foto)}" alt="${esc(p.nombre)}">
    <div class="fi-t"><span class="tag">Por encargue</span><h3>${esc(p.nombre)}</h3><p>${esc(p.texto)}</p>
    <a class="btn gold" href="${esc(wa(`¡${N.saludo || "Hola Marietta"}! ${p.mensaje}`))}" target="_blank" rel="noopener">Encargar por WhatsApp ↗</a></div>
  </article>`).join("");
  const hoy0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const nb = new Date(now.getFullYear(), 11, 24), an = new Date(now.getFullYear(), 11, 31);
  const dias = d => Math.round((d - hoy0) / 864e5);
  let cuenta = "";
  if (dias(nb) > 1) cuenta = `<b>${dias(nb)}</b><span>días para Nochebuena</span>`;
  else if (dias(nb) === 1) cuenta = `<b>1</b><span>día para Nochebuena</span>`;
  else if (dias(nb) === 0) cuenta = `<b>Hoy</b><span>es Nochebuena</span>`;
  else if (dias(an) > 0) cuenta = `<b>${dias(an)}</b><span>${dias(an) === 1 ? "día" : "días"} para Año Nuevo</span>`;
  if (cuenta) $("#cuenta").innerHTML = cuenta; else $("#cuenta").remove();
  $("#fiestas").classList.add("on"); $("#navFiestas").hidden = false;
}
}