/* Angel Jain — portfolio. Part 1: loader, header, hero, night mode */
(() => {
  const S = window.SITE;
  const $ = (s) => document.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;

  /* ---------- clock + greeting ---------- */
  function tick() {
    const d = new Date();
    $("#clock").textContent = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: S.timeZone }).replace(" ", "").toLowerCase();
    const h = +d.toLocaleString("en-US", { hour: "numeric", hour12: false, timeZone: S.timeZone });
    $("#greeting").textContent = (h < 5 ? "Up late? Me too" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening") + " from Hyderabad";
  }
  tick(); setInterval(tick, 15000);

  /* ---------- night mode: pull chain + fairy lights ---------- */
  const saved = localStorage.getItem("aj-theme");
  if (saved) root.dataset.theme = saved;
  (function fairy() {
    const n = 22, w = 1000, pts = [];
    let d = "M0 8";
    for (let i = 0; i <= n; i++) {
      const x = (i / n) * w, y = 8 + Math.sin((i / n) * Math.PI * 3) * 18 + 22;
      pts.push([x, y]); d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    $("#fairy").innerHTML = `<svg viewBox="0 0 ${w} 80" preserveAspectRatio="none"><path d="${d}"/>${pts.map(([x, y], i) => `<circle class="bulb" cx="${x}" cy="${y + 5}" r="4" style="animation-delay:${(i % 5) * .4}s"/>`).join("")}</svg>`;
  })();
  const chain = $("#chain");
  chain.addEventListener("click", () => {
    const night = root.dataset.theme !== "night";
    root.dataset.theme = night ? "night" : "day";
    localStorage.setItem("aj-theme", root.dataset.theme);
    if (window.gsap && !reduce) {
      gsap.timeline().to(chain, { y: 34, duration: .18, ease: "power2.in" })
        .to(chain, { y: 0, duration: 1.1, ease: "elastic.out(1.1, .3)" })
        .fromTo(chain, { rotation: -6 }, { rotation: 0, duration: 1.4, ease: "elastic.out(1, .2)" }, "<");
    }
  });

  /* ---------- split-flap role board ---------- */
  const CH = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&";
  window.makeFlap = function (board, W) {
    const tiles = Array.from({ length: W }, () => {
      const el = document.createElement("div");
      el.className = "ft";
      el.innerHTML = '<div class="t"><span> </span></div><div class="b"><span> </span></div><div class="ft-a"><span> </span></div><div class="ft-b"><span> </span></div>';
      board.appendChild(el);
      const [t, b, a, f] = el.querySelectorAll("span");
      return { el, t, b, a, f, cur: " " };
    });
    const flipTo = (tile, ch) => {
      tile.t.textContent = ch; tile.f.textContent = ch; tile.a.textContent = tile.cur;
      tile.el.classList.remove("go"); void tile.el.offsetWidth; tile.el.classList.add("go");
      tile.cur = ch;
      setTimeout(() => { tile.b.textContent = ch; tile.a.textContent = ch; }, 140);
    };
    return function show(text) {
      const s = text.toUpperCase().slice(0, W).padEnd(W, " ");
      tiles.forEach((tile, k) => {
        if (reduce) { [tile.t, tile.b, tile.a, tile.f].forEach((x) => (x.textContent = s[k])); tile.cur = s[k]; return; }
        clearTimeout(tile.timer);
        let steps = (tile.cur === s[k] ? 0 : 2 + Math.floor(Math.random() * 4)) + Math.floor(k / 3);
        const run = () => {
          if (steps-- > 0) { flipTo(tile, CH[(CH.indexOf(tile.cur) + 1 + Math.floor(Math.random() * 6)) % CH.length]); tile.timer = setTimeout(run, 150); }
          else if (tile.cur !== s[k]) flipTo(tile, s[k]);
        };
        tile.timer = setTimeout(run, k * 25);
      });
    };
  };
  const showRole = makeFlap($("#flapBoard"), Math.max(...S.roles.map((r) => r.length)));
  $("#flapTotal").textContent = String(S.roles.length).padStart(2, "0");
  function show(text, i) { showRole(text); $("#flapIndex").textContent = String(i + 1).padStart(2, "0"); }
  let ri = 0;
  function startFlap() { show(S.roles[0], 0); setInterval(() => { ri = (ri + 1) % S.roles.length; show(S.roles[ri], ri); }, 3400); }

  /* ---------- cursor + magnetic ---------- */
  if (window.gsap && fine) {
    const c = $("#cursor"), lbl = $("#cursorLabel");
    const x = gsap.quickTo(c, "x", { duration: .35, ease: "power3" }), y = gsap.quickTo(c, "y", { duration: .35, ease: "power3" });
    addEventListener("mousemove", (e) => { x(e.clientX); y(e.clientY); });
    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest("[data-cursor]");
      c.classList.toggle("big", !!t); lbl.textContent = t ? t.dataset.cursor : "";
    });
    document.querySelectorAll(".magnetic").forEach((b) => {
      b.addEventListener("mousemove", (e) => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4 }); });
      b.addEventListener("mouseleave", () => gsap.to(b, { x: 0, y: 0, duration: .8, ease: "elastic.out(1,.4)" }));
    });
    // hero parallax
    const vis = $("#heroVisual");
    const layers = [[".hero__arch", 10], [".hero__me", 22], [".note", 36], [".sticker-chip", 48]];
    addEventListener("mousemove", (e) => {
      const dx = e.clientX / innerWidth - .5, dy = e.clientY / innerHeight - .5;
      layers.forEach(([s, k]) => gsap.to(vis.querySelectorAll(s), { x: dx * k, y: dy * k * .6, duration: 1, ease: "power3" }));
    });
  }

  /* ---------- loader → cover opens → hero intro ---------- */
  const deck = $("#deck");
  const cards = [["#1d1719", "Angel Jain", "✦"], ...S.tabs.map((t, i) => [t.color, t.name, "0" + (i + 1)])];
  deck.innerHTML = cards.map(([c, n, k]) => `<div class="deck-card" style="--c:${c}"><span>${n}</span><i>${k}</i></div>`).join("");

  function intro() {
    startFlap();
    document.body.classList.remove("is-loading");
    if (!window.gsap || reduce) { $("#loader").remove(); $("#cover").remove(); $(".circled path").style.strokeDashoffset = 0; return; }
    gsap.timeline()
      .from(".hero__title .rv", { yPercent: 110, duration: 1.1, stagger: .12, ease: "expo.out" })
      .from(".hero .eyebrow, .flap, .hero__lede, .hero__cta, .hero__foot", { y: 30, opacity: 0, duration: .9, stagger: .07, ease: "power3.out" }, "-=.8")
      .from(".hero__arch", { scaleY: 0, transformOrigin: "bottom", duration: 1.2, ease: "expo.out" }, "-=1.1")
      .from(".hero__me", { y: 120, opacity: 0, duration: 1.3, ease: "expo.out" }, "-=1")
      .from(".note, .sticker-chip, .ability-btn", { scale: 0, opacity: 0, stagger: .08, duration: .6, ease: "back.out(2)" }, "-=.6")
      .to(".circled path", { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, "-=.4")
      .from(chain, { y: -200, duration: 1.4, ease: "elastic.out(1,.4)" }, "-=1.4");
  }

  if (!window.gsap || reduce) { intro(); return; }
  const dc = deck.querySelectorAll(".deck-card"), n = { v: 0 };
  gsap.set(dc, { y: (i) => i * 10, rotation: 0 });
  gsap.timeline()
    .to(n, { v: 100, duration: 2.6, ease: "power2.inOut", onUpdate: () => { $("#loaderCount").textContent = String(Math.round(n.v)).padStart(3, "0"); $("#loaderBar").style.width = n.v + "%"; } }, 0)
    .to(dc, { y: (i) => (i - 2) * 58, rotation: (i) => (i - 2) * 3, duration: 1, stagger: .06, ease: "expo.out" }, .2)
    .to(".loader__sign text", { strokeDashoffset: 0, duration: 2, ease: "power1.inOut" }, .4)
    .to(".loader__sign text", { fill: "#ecbcbc", duration: .6 }, 2.1)
    .to(dc, { y: 0, rotation: 0, duration: .5, stagger: { each: .04, from: "end" }, ease: "power3.in" }, 2.3)
    .set("#cover", { visibility: "visible", rotationY: 0 }, 2.85)
    .set("#loader", { display: "none" }, 2.9)
    .to("#cover", { rotationY: -110, transformPerspective: 1600, duration: 1.3, ease: "power3.inOut" }, 3.1)
    .to("#cover", { opacity: 0, duration: .3 }, 4.1)
    .set("#cover", { display: "none" })
    .add(intro, 3.5);
})();
