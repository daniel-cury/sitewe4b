{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
const TEL = "5511981630001";

/* Projetos: lista curta na página inicial, completa em projetos.html */
const rows = $("#rows"), cases = $("#cases");
if (rows) PROJETOS.slice(0, 3).forEach((p, i) => {
  const li = el("li"), a = el("a");
  a.href = "projetos.html#projeto-" + (i + 1);
  a.append(el("span", p.area), el("h3", p.titulo));
  if (p.exemplo) a.append(el("span", "Texto de exemplo", "tag"));
  li.append(a); rows.append(li);
});
if (cases) {
  PROJETOS.forEach((p, i) => {
    const art = el("article", "", "case"), who = el("div", "", "who"), main = el("div"), dl = el("dl");
    art.id = "projeto-" + (i + 1); art.dataset.area = p.area;
    who.append(el("b", p.area), el("span", p.cliente), el("span", p.setor));
    if (p.exemplo) who.append(el("span", "Texto de exemplo", "tag"));
    for (const [t, k] of [["Desafio", "desafio"], ["O que fizemos", "atuacao"], ["Resultado", "resultado"]]) {
      const d = el("div"); d.append(el("dt", t), el("dd", p[k])); dl.append(d);
    }
    main.append(el("h2", p.titulo), dl); art.append(who, main); cases.append(art);
  });
  const bar = $("#filters");
  ["Todos", ...new Set(PROJETOS.map(p => p.area))].forEach((area, i) => {
    const b = el("button", area); b.type = "button"; b.setAttribute("aria-pressed", i === 0);
    b.onclick = () => {
      $$("button", bar).forEach(x => x.setAttribute("aria-pressed", x === b));
      $$(".case").forEach(c => c.hidden = i > 0 && c.dataset.area !== area);
    };
    bar.append(b);
  });
  if (location.hash) $(location.hash)?.scrollIntoView();
}

/* Painéis: deslizam um sobre o outro e o desenho se abre com a rolagem */
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const stuck = $$(".panel,.stick"), drawn = $$(".panel");
const links = $$(".top nav a[href^='#']"), targets = links.map(a => $(a.hash));
const navH = () => $(".top").offsetHeight;
/* Painel mais alto que a tela só prende depois de mostrar o próprio fim. */
const fit = () => stuck.forEach(p => p.style.top = Math.min(navH(), innerHeight - p.offsetHeight) + "px");
const draw = () => {
  if (!still) drawn.forEach(p => {
    const seen = (innerHeight - p.getBoundingClientRect().top) / (innerHeight - navH());
    p.style.setProperty("--p", Math.max(0, Math.min(1, seen)).toFixed(3));
  });
  let now = -1;
  targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top < innerHeight * .45) now = i; });
  if (scrollY + innerHeight > document.documentElement.scrollHeight - 4) now = links.length - 1;
  links.forEach((a, i) => i === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
};
let queued = false;
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } };
const resized = new ResizeObserver(() => { fit(); ask(); });
stuck.forEach(p => resized.observe(p));
addEventListener("resize", () => { fit(); ask(); });
addEventListener("scroll", ask, { passive: true });
fit(); draw();

/* Contato: monta a mensagem e abre o WhatsApp, sem precisar de servidor */
const form = $("#form");
if (form) form.onsubmit = e => {
  e.preventDefault();
  const d = new FormData(form), v = k => String(d.get(k) || "").trim();
  const txt = `Olá, sou ${v("nome")}${v("empresa") ? ", da " + v("empresa") : ""}.\nAssunto: ${v("assunto")}\n\n${v("mensagem")}`;
  open(`https://wa.me/${TEL}?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
};
$$(".ano").forEach(e => e.textContent = new Date().getFullYear());
}
