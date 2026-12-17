/* ==========================================================
   Angel Jain — Portfolio interactions
   Edit CONFIG below to update contact details and roles.
   ========================================================== */
const CONFIG = {
  email: "", // e.g. "angel@example.com" — the contact form opens a pre-filled email to this address
  socials: [
    { label: "GitHub", url: "https://github.com/jainangel2101" },
    { label: "LinkedIn", url: "" },
    { label: "Instagram", url: "" },
  ],
  roles: ["AI & ML Student", "Creative Thinker", "Marketing Nerd", "Hackathon Kid", "Storyteller"],
  timeZone: "Asia/Kolkata",
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGsap = typeof window.gsap !== "undefined";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- socials + year ---------- */
$$("[data-socials]").forEach((wrap) => {
  CONFIG.socials.forEach(({ label, url }) => {
    const a = document.createElement("a");
    a.textContent = label + " ↗";
    a.href = url || "#connect";
    if (url) { a.target = "_blank"; a.rel = "noopener"; }
    a.dataset.cursor = label.toLowerCase();
    wrap.appendChild(a);
  });
});
$("#year").textContent = new Date().getFullYear();

/* ---------- clock ---------- */
function tick() {
  const now = new Date();
  $("#clock").textContent = now
    .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: CONFIG.timeZone })
    .replace(" ", "").toLowerCase();
  $("#date").textContent = now.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: CONFIG.timeZone });
}
tick();
setInterval(tick, 15000);

/* ---------- menu ---------- */
const menuBtn = $("#menuBtn");
const menu = $("#menu");
function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-hidden", !open);
  if (window.lenis) open ? lenis.stop() : lenis.start();
}
menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

/* ---------- smooth scroll (Lenis) ---------- */
let lenis = null;
if (!reduceMotion && typeof window.Lenis !== "undefined") {
  lenis = new Lenis({ lerp: 0.09 });
  window.lenis = lenis;
  if (hasGsap) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = id === "#top" ? 0 : $(id);
    if (target === null) return;
    e.preventDefault();
    setMenu(false);
    if (lenis) lenis.scrollTo(target, { duration: 1.6 });
    else if (target === 0) window.scrollTo({ top: 0, behavior: "smooth" });
    else target.scrollIntoView({ behavior: "smooth" });
  });
});

/* ---------- split-flap role board ---------- */
const board = $("#flapBoard");
const CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ&♡✦";
const width = Math.max(...CONFIG.roles.map((r) => r.length));
const tiles = Array.from({ length: width }, () => {
  const t = document.createElement("span");
  t.className = "flap__tile";
  t.textContent = " ";
  board.appendChild(t);
  return t;
});
$("#flapTotal").textContent = String(CONFIG.roles.length).padStart(2, "0");
let roleIndex = 0;
function showRole(text) {
  const padded = text.toUpperCase().padEnd(width, " ");
  tiles.forEach((tile, i) => {
    const target = padded[i];
    if (reduceMotion) { tile.textContent = target; return; }
    let steps = 4 + i + Math.floor(Math.random() * 4);
    const spin = () => {
      if (steps-- <= 0) { tile.textContent = target; tile.classList.remove("is-flipping"); return; }
      tile.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
      tile.classList.remove("is-flipping"); void tile.offsetWidth; tile.classList.add("is-flipping");
      setTimeout(spin, 55);
    };
    spin();
  });
  $("#flapIndex").textContent = String(roleIndex + 1).padStart(2, "0");
  $("#flap").setAttribute("aria-label", "I am a " + text);
}
function startFlap() {
  showRole(CONFIG.roles[0]);
  setInterval(() => {
    roleIndex = (roleIndex + 1) % CONFIG.roles.length;
    showRole(CONFIG.roles[roleIndex]);
  }, 3200);
}

/* ---------- polaroid: flip + tilt ---------- */
const polaroid = $("#heroPolaroid");
polaroid.addEventListener("click", () => polaroid.classList.toggle("is-flipped"));
polaroid.setAttribute("role", "button");
polaroid.setAttribute("tabindex", "0");
polaroid.setAttribute("aria-label", "Flip to see Angel's ability card");
polaroid.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); polaroid.click(); } });
if (hasGsap && !reduceMotion && matchMedia("(hover: hover)").matches) {
  const visual = $(".hero__visual");
  const rx = gsap.quickTo(polaroid, "rotationX", { duration: 0.6, ease: "power3" });
  const ry = gsap.quickTo(polaroid, "rotationY", { duration: 0.6, ease: "power3" });
  visual.addEventListener("mousemove", (e) => {
    const r = visual.getBoundingClientRect();
    ry(((e.clientX - r.left) / r.width - 0.5) * 16);
    rx(-((e.clientY - r.top) / r.height - 0.5) * 16);
  });
  visual.addEventListener("mouseleave", () => { rx(0); ry(0); });
}

/* ---------- custom cursor ---------- */
const cursor = $("#cursor");
const cursorLabel = $("#cursorLabel");
if (hasGsap && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const cx = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
  const cy = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });
  window.addEventListener("mousemove", (e) => { cx(e.clientX); cy(e.clientY); });
  document.addEventListener("mouseover", (e) => {
    const el = e.target.closest("[data-cursor]");
    cursor.classList.toggle("is-big", !!el);
    cursorLabel.textContent = el ? el.dataset.cursor : "";
  });
}

/* ---------- magnetic buttons ---------- */
if (hasGsap && !reduceMotion) {
  $$(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: "power3" });
    });
    btn.addEventListener("mouseleave", () => gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" }));
  });
}

/* ---------- click sparkles ---------- */
if (hasGsap && !reduceMotion) {
  document.addEventListener("click", (e) => {
    if (e.target.closest("input, textarea, .sticker")) return;
    for (let i = 0; i < 7; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      s.textContent = i % 2 ? "♡" : "✦";
      s.style.left = e.clientX + "px";
      s.style.top = e.clientY + "px";
      document.body.appendChild(s);
      const a = (Math.PI * 2 * i) / 7 + Math.random() * 0.5;
      const d = 40 + Math.random() * 40;
      gsap.fromTo(s, { x: -6, y: -10, scale: 0.4, opacity: 1 }, {
        x: Math.cos(a) * d, y: Math.sin(a) * d, scale: 1, rotation: Math.random() * 180, opacity: 0,
        duration: 0.9, ease: "power3.out", onComplete: () => s.remove(),
      });
    }
  });
}

/* ---------- draggable stickers ---------- */
$$(".sticker").forEach((st) => {
  let startX, startY, baseX = 0, baseY = 0, z = 10;
  st.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    st.setPointerCapture(e.pointerId);
    st.classList.add("is-drag");
    st.style.zIndex = ++z + Date.now() % 1000;
    startX = e.clientX - baseX; startY = e.clientY - baseY;
    $(".board__hint")?.remove();
  });
  st.addEventListener("pointermove", (e) => {
    if (!st.classList.contains("is-drag")) return;
    const boardR = $("#board").getBoundingClientRect();
    const r = st.getBoundingClientRect();
    let nx = e.clientX - startX, ny = e.clientY - startY;
    // keep inside the board
    const dx = nx - baseX, dy = ny - baseY;
    if (r.left + dx < boardR.left) nx = baseX + (boardR.left - r.left);
    if (r.right + dx > boardR.right) nx = baseX + (boardR.right - r.right);
    if (r.top + dy < boardR.top) ny = baseY + (boardR.top - r.top);
    if (r.bottom + dy > boardR.bottom) ny = baseY + (boardR.bottom - r.bottom);
    baseX = nx; baseY = ny;
    st.style.translate = `${nx}px ${ny}px`;
  });
  const end = () => st.classList.remove("is-drag");
  st.addEventListener("pointerup", end);
  st.addEventListener("pointercancel", end);
});

/* ---------- contact form → email ---------- */
function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 600); }, 3200);
}
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  if (!CONFIG.email) { toast("Thanks! Angel's inbox is being set up, check back soon ♡"); return; }
  const subject = encodeURIComponent(`Hello from ${f.get("name")}`);
  const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
  window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
  toast("Opening your email app ✦");
  e.target.reset();
});

/* ---------- split words for the about lead ---------- */
$$(".split-words").forEach((p) => {
  p.innerHTML = p.innerHTML.split(" ").map((w) => `<span class="w">${w}</span>`).join(" ");
});

/* ==========================================================
   Loader + scroll animations
   ========================================================== */
function intro() {
  startFlap();
  if (!hasGsap || reduceMotion) {
    $("#loader").remove();
    document.body.classList.remove("is-loading");
    $(".circled path").style.strokeDashoffset = 0;
    $$(".about__lead .w").forEach((w) => (w.style.opacity = 1));
    return;
  }
  const tl = gsap.timeline();
  tl.to("#loader", { yPercent: -100, duration: 1.1, ease: "expo.inOut" })
    .set("#loader", { display: "none" })
    .add(() => document.body.classList.remove("is-loading"), "-=0.6")
    .from(".hero__title .reveal", { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "expo.out" }, "-=0.6")
    .from(".hero .eyebrow, .flap, .hero__lede, .hero__cta, .hero__foot", { y: 30, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }, "-=0.8")
    .from("#heroPolaroid", { y: 120, rotation: 14, opacity: 0, duration: 1.4, ease: "expo.out" }, "-=1.2")
    .from(".doodle, .hero__note", { scale: 0, opacity: 0, stagger: 0.1, duration: 0.6, ease: "back.out(2)" }, "-=0.6")
    .to(".circled path", { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, "-=0.4");
}

function runLoader() {
  document.body.classList.add("is-loading");
  if (!hasGsap || reduceMotion) { intro(); return; }
  const counter = { v: 0 };
  const tl = gsap.timeline({ onComplete: intro });
  tl.to(".loader__photo img", { opacity: 1, duration: 0.4 })
    .to(counter, {
      v: 100, duration: 2.1, ease: "power2.inOut",
      onUpdate: () => ($("#loaderCount").textContent = Math.round(counter.v)),
    }, 0)
    .to(".loader__photo img", { filter: "brightness(1) sepia(0)", duration: 2.1, ease: "power1.in" }, 0)
    .to(".loader__polaroid", { rotation: 3, duration: 2.1, ease: "power1.inOut" }, 0)
    .add(() => ($(".loader__caption").textContent = "ta-da ✦"), 2.05)
    .to({}, { duration: 0.35 });
}

function scrollAnimations() {
  if (!hasGsap || reduceMotion) return;
  gsap.registerPlugin(ScrollTrigger);

  // progress bar
  gsap.to("#progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

  // about
  gsap.from(".about__frame", { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: ".about", start: "top 70%" } });
  gsap.to(".about__frame img", { yPercent: -15, ease: "none", scrollTrigger: { trigger: ".about", scrub: true } });
  gsap.from(".about .big", { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".about .big", start: "top 85%" } });
  gsap.to(".about__lead .w", { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".about__lead", start: "top 80%", end: "bottom 45%", scrub: true } });
  $$("[data-count]").forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, { v: +el.dataset.count, duration: 1.6, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(o.v)), scrollTrigger: { trigger: el, start: "top 90%" } });
  });

  // horizontal work strip (desktop)
  const mm = gsap.matchMedia();
  mm.add("(min-width: 861px)", () => {
    const track = $("#workTrack");
    const dist = () => track.scrollWidth - window.innerWidth;
    gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: ".work", pin: ".work__pin", start: "top top", end: () => "+=" + dist(), scrub: 1, invalidateOnRefresh: true },
    });
  });
  mm.add("(max-width: 860px)", () => {
    $$(".project").forEach((p) => gsap.from(p, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: p, start: "top 88%" } }));
  });

  // toolkit stickers pop in
  gsap.from(".sticker", { scale: 0, rotation: () => gsap.utils.random(-40, 40), duration: 0.8, stagger: 0.05, ease: "back.out(1.8)", scrollTrigger: { trigger: "#board", start: "top 75%" } });
  gsap.from(".toolkit__head > *", { y: 40, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".toolkit", start: "top 75%" } });

  // story chapters
  const chapters = $$(".chapter");
  const num = $("#storyNum");
  const bar = $("#storyBar");
  chapters.forEach((ch, i) => {
    ScrollTrigger.create({
      trigger: ch, start: "top 55%", end: "bottom 55%",
      onToggle: (self) => {
        if (!self.isActive) return;
        chapters.forEach((c) => c.classList.toggle("is-active", c === ch));
        if (num.textContent !== ch.dataset.ch) {
          gsap.timeline()
            .to(num, { yPercent: self.direction > 0 ? -40 : 40, opacity: 0, duration: 0.18, ease: "power2.in" })
            .add(() => (num.textContent = ch.dataset.ch))
            .fromTo(num, { yPercent: self.direction > 0 ? 40 : -40 }, { yPercent: 0, opacity: 1, duration: 0.35, ease: "power3.out" });
        }
        bar.style.width = ((i + 1) / chapters.length) * 100 + "%";
      },
    });
  });

  // connect
  gsap.from(".connect__title", { y: 80, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".connect", start: "top 70%" } });
  gsap.from(".footer__sign", { yPercent: 60, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".footer", start: "top 95%" } });
}

window.addEventListener("load", () => window.ScrollTrigger?.refresh());
scrollAnimations();
runLoader();
