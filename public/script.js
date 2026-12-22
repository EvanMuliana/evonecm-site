(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }
  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".nav a[href^='#']")];
  if ("IntersectionObserver" in window && links.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
  }
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealTargets = [
      ...document.querySelectorAll(".section-label, .section-heading, .about-grid, .stats-band, .journey-item, .honors, .project-card, .creator-grid, .contact-main, .contact-footer")
    ];
    revealTargets.forEach((el, index) => {
      el.classList.add("js-reveal");
      if (el.classList.contains("journey-item") || el.classList.contains("project-card")) {
        el.style.setProperty("--reveal-delay", (index % 4) * 75 + "ms");
      }
    });
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach(el => revealObserver.observe(el));
    const portraitFrame = document.querySelector(".portrait-frame");
    if (portraitFrame) {
      const portraitObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            portraitFrame.classList.add("is-visible");
            portraitObserver.disconnect();
          }
        });
      }, { threshold: 0.2 });
      portraitObserver.observe(portraitFrame);
    }
  }
})();