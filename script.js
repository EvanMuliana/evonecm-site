(() => {
  const C = CONTENT;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const row = (when, html) => `<li><span class="when">${esc(when)}</span><div>${html}</div></li>`;

  $("name").textContent = C.name;
  $("tagline").textContent = C.tagline;
  $("intro").textContent = C.intro;
  $("portrait").src = "assets/evan.jpg";
  $("about-body").innerHTML = C.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("timeline").innerHTML = C.experience
    .map((e) => row(e.when, `<strong>${esc(e.role)}</strong><span class="org">${esc(e.org)}</span>`)).join("");
  $("honors").innerHTML = C.honors.map((h) => row(h.when, esc(h.text))).join("");
  $("certs").innerHTML = C.certs.map((c) => `<li>${esc(c)}</li>`).join("");
  $("projects-list").innerHTML = C.projects.map((p) =>
    `<article class="proj"><span class="when">${esc(p.when)}</span><div><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p><p class="status">${esc(p.status)}</p></div></article>`).join("");
  $("other").innerHTML = C.other.map((o) => row(o.when, `<strong>${esc(o.name)}</strong> ${esc(o.text)}`)).join("");
  $("wowz-text").textContent = C.wowz.text;
  $("stats").innerHTML = C.wowz.stats.map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join("");
  $("wowz-note").textContent = C.wowz.note;
  $("wowz-link").href = C.wowz.link;
  $("contact-text").textContent = C.contact.text;
  const mail = $("email");
  mail.href = "mailto:" + C.contact.email;
  mail.textContent = C.contact.email;
  $("links").innerHTML = C.contact.links
    .map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("");
  $("year").textContent = "© " + new Date().getFullYear();
})();