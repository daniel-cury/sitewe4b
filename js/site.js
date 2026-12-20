{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const CHAVE = ""; /* chave do web3forms.com: define qual e-mail recebe o formulário, sem mostrar o endereço */
document.documentElement.classList.add("js");

/* Soluções: abas. Cada uma tem endereço próprio, como #valuation */
const tabs = $$("[role=tab]"), items = $$(".sol-item");
const select = id => {
  tabs.forEach(t => {
    const on = t.getAttribute("aria-controls") === id;
    t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
  });
  items.forEach(i => i.classList.toggle("on", i.id === id));
};
const isItem = id => items.some(i => i.id === id);
tabs.forEach((t, n) => {
  t.onclick = () => { const id = t.getAttribute("aria-controls"); select(id); history.replaceState(null, "", "#" + id); };
  t.onkeydown = e => {
    const to = { ArrowRight: n + 1, ArrowLeft: n - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault(); const next = tabs[(to + tabs.length) % tabs.length]; next.focus(); next.click();
  };
});
const openFromHash = () => { const id = location.hash.slice(1); if (isItem(id)) { select(id); $("#solucoes").scrollIntoView(); } };
addEventListener("hashchange", openFromHash);

/* Menu Soluções */
const opener = $("#abre-solucoes"), menu = $("#menu-solucoes");
const toggle = on => opener.setAttribute("aria-expanded", on);
opener.onclick = () => toggle(opener.getAttribute("aria-expanded") !== "true");
menu.onclick = e => {
  const a = e.target.closest("a"); if (!a) return;
  e.preventDefault(); toggle(false); history.pushState(null, "", a.hash); openFromHash();
};
addEventListener("click", e => { if (!e.target.closest(".drop")) toggle(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && opener.getAttribute("aria-expanded") === "true") { toggle(false); opener.focus(); } });

/* Seções que deslizam uma sobre a outra, e o item ativo do menu */
const stuck = $$(".stick"), spies = $$("[data-spy]"), targets = spies.map(s => document.getElementById(s.dataset.spy));
/* Seção mais alta que a tela só prende depois de mostrar o próprio fim. */
const fit = () => stuck.forEach(p => p.style.top = Math.min($(".top").offsetHeight, innerHeight - p.offsetHeight) + "px");
const mark = () => {
  let now = 0;
  targets.forEach((t, i) => { if (t.getBoundingClientRect().top < innerHeight * .45) now = i; });
  if (scrollY + innerHeight > document.documentElement.scrollHeight - 4) now = spies.length - 1;
  spies.forEach((s, i) => i === now ? s.setAttribute("aria-current", "true") : s.removeAttribute("aria-current"));
};
let queued = false;
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; mark(); }); } };
const resized = new ResizeObserver(() => { fit(); ask(); });
stuck.forEach(p => resized.observe(p));
addEventListener("resize", () => { fit(); ask(); });
addEventListener("scroll", ask, { passive: true });
fit(); mark(); openFromHash();
/* O navegador rola até a âncora por conta própria ao carregar; isto volta para o topo das abas. */
addEventListener("load", () => requestAnimationFrame(openFromHash));

/* Contato: envia por e-mail pelo Web3Forms, sem sair da página */
const form = $("#form"), send = $("button", form), notice = $("#aviso");
form.onsubmit = async e => {
  e.preventDefault();
  if (send.disabled) return;
  const d = Object.fromEntries(new FormData(form));
  send.disabled = true; notice.className = "full"; notice.textContent = "Enviando...";
  let ok = false;
  try {
    if (!CHAVE) throw new Error("Falta a CHAVE do formulário em js/site.js");
    const r = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: CHAVE, subject: `Contato pelo site: ${d.nome} (${d.empresa})`, from_name: "Site We4b", ...d }),
      signal: AbortSignal.timeout(20000)
    });
    ok = r.ok && (await r.json()).success === true;
  } catch (err) { console.warn(err.message); }
  send.disabled = false;
  notice.classList.add(ok ? "ok" : "falha");
  notice.textContent = ok ? "Mensagem enviada. Obrigado pelo contato! Responderemos em breve." : "Não foi possível enviar a mensagem. Tente novamente ou ligue para +55 11 98163-0001.";
  if (ok) form.reset();
};
}
