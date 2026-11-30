const html = document.documentElement;
const body = document.body;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

html.classList.remove("no-js");

/* --------------------------------------------------------------------------
   Intro: let the browser paint the initial state before the entrance starts.
   -------------------------------------------------------------------------- */

requestAnimationFrame(() => {
  requestAnimationFrame(() => html.classList.add("is-loaded"));
});

/* --------------------------------------------------------------------------
   Nav, progress and the current section
   -------------------------------------------------------------------------- */

const nav = $("#nav");
const progress = $("#progress-bar");
const sections = $$("main section[id]");
const navLinks = $$(".nav__links a");
let scrollQueued = false;
let statement = null;
let words = [];

function updateActiveSection() {
  const line = window.scrollY + window.innerHeight * 0.42;
  let current = "";

  sections.forEach((section) => {
    const top = section.getBoundingClientRect().top + window.scrollY;
    if (top <= line) current = section.id;
  });

  navLinks.forEach((link) => {
    if (current && link.getAttribute("href") === `#${current}`) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function updateNav() {
  if (nav) nav.classList.toggle("is-stuck", window.scrollY > 20);

  if (progress) {
    const max = html.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  }

  updateActiveSection();
  updateWords();
}

function onScroll() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    updateNav();
    scrollQueued = false;
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
updateNav();

/* --------------------------------------------------------------------------
   Mobile sheet
   -------------------------------------------------------------------------- */

const menuBtn = $("#menu-btn");
const sheet = $("#menu-sheet");
let menuOpen = false;

function setMenu(open) {
  if (!menuBtn || !sheet) return;
  menuOpen = open;
  body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  sheet.inert = !open;

  if (open) {
    const first = $("a", sheet);
    if (first)
      window.setTimeout(() => first.focus({ preventScroll: true }), 80);
  } else if (
    document.activeElement === menuBtn ||
    sheet.contains(document.activeElement)
  ) {
    menuBtn.focus({ preventScroll: true });
  }
}

if (menuBtn && sheet) {
  menuBtn.addEventListener("click", () => setMenu(!menuOpen));

  $$("a", sheet).forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (!menuOpen) return;

    if (event.key === "Escape") {
      setMenu(false);
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = [menuBtn, ...$$("a[href]", sheet)].filter(
      (el) => el.offsetParent !== null
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window
    .matchMedia("(min-width: 1101px)")
    .addEventListener("change", (event) => {
      if (event.matches) setMenu(false);
    });
}

/* --------------------------------------------------------------------------
   Theme
   -------------------------------------------------------------------------- */

const themeBtn = $("#theme-toggle");
const themeMeta = $("#theme-color");

function themeLabel() {
  return html.classList.contains("dark")
    ? "Switch to light theme"
    : "Switch to dark theme";
}

function syncThemeMeta() {
  if (themeMeta) {
    const bg = getComputedStyle(html).getPropertyValue("--bg").trim();
    if (bg) themeMeta.setAttribute("content", bg);
  }
  if (themeBtn) themeBtn.setAttribute("aria-label", themeLabel());
}

function setTheme(dark, save) {
  html.classList.toggle("dark", dark);
  if (save) {
    try {
      localStorage.setItem("color-theme", dark ? "dark" : "light");
    } catch (error) {
      /* storage can be unavailable in private mode */
    }
  }
  syncThemeMeta();
  window.dispatchEvent(new CustomEvent("themechange", { detail: { dark } }));
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    setTheme(!html.classList.contains("dark"), true);
  });
}

window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", (event) => {
    let saved = null;
    try {
      saved = localStorage.getItem("color-theme");
    } catch (error) {
      saved = null;
    }
    if (!saved) setTheme(event.matches, false);
  });

syncThemeMeta();

/* --------------------------------------------------------------------------
   Accordion
   -------------------------------------------------------------------------- */

function setAccordion(acc, open) {
  const trigger = $(".acc__trigger", acc);
  const panel = $(".acc__panel", acc);
  if (!trigger || !panel) return;

  acc.classList.toggle("is-open", open);
  trigger.setAttribute("aria-expanded", String(open));
  panel.inert = !open;
  panel.setAttribute("aria-hidden", String(!open));
}

$$(".acc").forEach((acc) => {
  const trigger = $(".acc__trigger", acc);
  if (!trigger) return;

  setAccordion(acc, acc.classList.contains("is-open"));

  trigger.addEventListener("click", () => {
    const willOpen = !acc.classList.contains("is-open");
    $$(".acc.is-open").forEach((other) => {
      if (other !== acc) setAccordion(other, false);
    });
    setAccordion(acc, willOpen);
  });
});

/* --------------------------------------------------------------------------
   Word-by-word highlight in the About statement.
   -------------------------------------------------------------------------- */

statement = $("[data-words]");

function splitWords(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = child.textContent.split(/(\s+)/);
        const fragment = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            fragment.append(document.createTextNode(part));
          } else {
            const word = document.createElement("span");
            word.dataset.word = "";
            word.textContent = part;
            fragment.append(word);
          }
        });
        child.replaceWith(fragment);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  };

  walk(el);
  return $$("[data-word]", el);
}

function updateWords() {
  if (!statement || !words.length) return;

  const rect = statement.getBoundingClientRect();
  const viewport = window.innerHeight;
  if (rect.top > viewport) return;

  const start = viewport * 0.88;
  const travel = Math.min(viewport * 0.62, rect.height * 1.4);
  const progress = clamp((start - rect.top) / travel, 0, 1);
  const lit = Math.round(progress * words.length);

  words.forEach((word, index) => {
    word.classList.toggle("is-lit", index < lit);
  });
}

if (statement && !reduceMotion.matches) {
  words = splitWords(statement);
  statement.classList.add("is-split");
  updateWords();
}

/* --------------------------------------------------------------------------
   Scroll reveals and pointer light
   -------------------------------------------------------------------------- */

const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const revealTargets = $$(".section__head, .work-card");

if (revealTargets.length) {
  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    try {
      html.classList.add("reveal-ready");
      const reveal = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-inview");
            reveal.unobserve(entry.target);
          });
        },
        { threshold: 0.12 }
      );
      revealTargets.forEach((el) => reveal.observe(el));
    } catch (error) {
      html.classList.remove("reveal-ready");
      revealTargets.forEach((el) => el.classList.add("is-inview"));
    }
  } else {
    revealTargets.forEach((el) => el.classList.add("is-inview"));
  }
}

const hero = $(".hero");
const heroGlow = $(".hero__glow");

if (hero && heroGlow && finePointer.matches && !reduceMotion.matches) {
  let mx = 72;
  let my = 42;
  let frame = 0;

  const paint = () => {
    heroGlow.style.setProperty("--mx", `${mx}%`);
    heroGlow.style.setProperty("--my", `${my}%`);
    frame = 0;
  };

  hero.addEventListener(
    "pointermove",
    (event) => {
      const rect = hero.getBoundingClientRect();
      mx = clamp(((event.clientX - rect.left) / rect.width) * 100, 0, 100);
      my = clamp(((event.clientY - rect.top) / rect.height) * 100, 0, 100);
      if (!frame) frame = requestAnimationFrame(paint);
    },
    { passive: true }
  );
}

if (finePointer.matches && !reduceMotion.matches) {
  $$(".work-card").forEach((card) => {
    let px = 50;
    let py = 0;
    let frame = 0;

    const paint = () => {
      card.style.setProperty("--px", `${px}%`);
      card.style.setProperty("--py", `${py}%`);
      frame = 0;
    };

    card.addEventListener(
      "pointermove",
      (event) => {
        const rect = card.getBoundingClientRect();
        px = clamp(((event.clientX - rect.left) / rect.width) * 100, 0, 100);
        py = clamp(((event.clientY - rect.top) / rect.height) * 100, 0, 100);
        if (!frame) frame = requestAnimationFrame(paint);
      },
      { passive: true }
    );
  });
}

/* --------------------------------------------------------------------------
   Footer year
   -------------------------------------------------------------------------- */

const year = String(new Date().getFullYear());
$$("[data-year]").forEach((el) => {
  el.textContent = year;
});
