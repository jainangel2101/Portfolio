/* Angel Jain — portfolio. Parts 2–4: scrapbook, chapters, journey, ability card, letter, menu */
(() => {
  const S = window.SITE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const G = window.gsap;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const anim = !!G && !reduce;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  if (anim) G.registerPlugin(ScrollTrigger);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (anim && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    G.ticker.add((t) => lenis.raf(t * 1000));
    G.ticker.lagSmoothing(0);
    if (document.body.classList.contains("is-loading")) {
      lenis.stop();
      new MutationObserver((_, o) => { if (!document.body.classList.contains("is-loading")) { lenis.start(); ScrollTrigger.refresh(); o.disconnect(); } })
        .observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
  }
  const lock = (on) => { if (lenis) on ? lenis.stop() : lenis.start(); document.documentElement.style.overflow = on ? "hidden" : ""; };
  function scrollToId(id) {
    const t = id === "#top" ? 0 : $(id);
    if (t === null) return;
    if (lenis) lenis.scrollTo(t, { duration: 1.5 });
    else if (t === 0) scrollTo({ top: 0, behavior: "smooth" });
    else t.scrollIntoView({ behavior: "smooth" });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const h = a.getAttribute("href");
    e.preventDefault();
    setMenu(false);
    if (h.startsWith("#/tab/")) { const i = S.tabs.findIndex((t) => "#/tab/" + t.slug === h); if (i > -1) openChapter(i, a); return; }
    if (chapter.classList.contains("open")) closeChapter();
    scrollToId(h);
  });

  /* ---------- shared bits: clocks, socials, marquee, year ---------- */
  const clockTick = () => {
    const t = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: S.timeZone }).replace(" ", "").toLowerCase();
    $$("[data-clock]").forEach((el) => (el.textContent = t));
    const dc = $("#depClock"); if (dc) dc.textContent = t.toUpperCase() + " IST";
  };
  clockTick(); setInterval(clockTick, 15000);
  $$("[data-socials]").forEach((w) => (w.innerHTML = S.socials.filter((s) => s.url).map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener" data-cursor="${esc(s.label.toLowerCase())}">${esc(s.label)} ↗</a>`).join("")));
  $$("[data-tablinks]").forEach((w) => (w.innerHTML = S.tabs.map((t) => `<a href="#/tab/${t.slug}">${esc(t.name)}</a>`).join("")));
  $("#year").textContent = new Date().getFullYear();
  const mq = S.marquee.map((w, i) => (i % 2 ? `<span><em>${esc(w)}</em></span><b>♡</b>` : `<span>${esc(w)}</span><b>✦</b>`)).join("");
  $("#marquee").innerHTML = mq + mq;

  /* ---------- menu ---------- */
  const menuItems = [["#top", "Home"], ...S.tabs.map((t) => ["#/tab/" + t.slug, t.name]), ["#story", "My story"], ["#letter", "Write to me"]];
  $("#menuList").innerHTML = menuItems.map(([h, n], i) => `<li><a href="${h}"><span>${String(i + 1).padStart(2, "0")}</span>${esc(n)}</a></li>`).join("");
  const menuBtn = $("#menuBtn");
  function setMenu(open) {
    if (document.body.classList.contains("menu-open") === open) return;
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", open);
    $("#menu").setAttribute("aria-hidden", !open);
    lock(open);
    if (open && anim) G.from("#menuList li", { y: 40, opacity: 0, stagger: .05, duration: .7, delay: .25, ease: "power3.out" });
  }
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));

  /* =================== PART 2: scrapbook =================== */
  const book = $("#book"), peek = $("#bookPeek");
  $("#bookTabs").innerHTML = S.tabs.map((t, i) => `<button class="btab" style="--c:${t.color}" data-i="${i}" data-cursor="open"><small>0${i + 1}</small>${esc(t.label)}</button>`).join("");
  $("#tabList").innerHTML = S.tabs.map((t, i) => `<button style="--c:${t.color}" data-i="${i}"><span>${esc(t.name)}</span><span>0${i + 1} →</span></button>`).join("");
  $$(".btab").forEach((b) => {
    const t = S.tabs[b.dataset.i];
    const on = () => {
      if (!t.peek) { book.classList.remove("peeking"); return; }
      $("img", peek).src = t.peek; $("span", peek).textContent = t.note;
      book.classList.add("peeking");
    };
    b.addEventListener("mouseenter", on); b.addEventListener("focus", on);
    b.addEventListener("mouseleave", () => book.classList.remove("peeking"));
    b.addEventListener("blur", () => book.classList.remove("peeking"));
  });
  $$("[data-i]", $("#work")).forEach((b) => b.addEventListener("click", () => openChapter(+b.dataset.i, b, true)));
  if (anim) {
    G.from(book, { y: 80, rotationX: 40, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".desk", start: "top 75%" } });
    G.from(".desk > span", { scale: 0, opacity: 0, stagger: .08, duration: .8, ease: "back.out(1.6)", scrollTrigger: { trigger: ".desk", start: "top 70%" } });
  }

  /* ---------- chapter overlay ---------- */
  const chapter = $("#chapter"), chScroll = $("#chScroll"), chInner = $("#chInner");
  let current = -1, pushed = false;
  function media(it) {
    if (it.frame === "laptop") return `<figure class="laptop"><div class="laptop__screen"><img src="${it.image}" alt="${esc(it.title)}" loading="lazy"></div><div class="laptop__base"></div><figcaption>${esc(it.caption || "")}</figcaption></figure>`;
    return `<figure class="polaroid"><span class="tape"></span><img src="${it.image}" alt="${esc(it.title)}" loading="lazy"><figcaption>${esc(it.caption || "")}</figcaption></figure>`;
  }
  function spread(it, i) {
    if (it.type === "soon") return `<article class="spread spread--soon" style="--i:${i}"><div class="caution caution--1">${"<span>UNDER CONSTRUCTION</span> ✦ GLUE STILL DRYING ✦ ".repeat(6)}</div>
      <p class="hand" style="font-size:1.6rem;color:var(--ch-color)">this page is still being glued in…</p><h3>Campaigns, content &amp;<br/>brand stories, coming soon.</h3>
      <p style="max-width:34rem;margin:0 auto;color:#4a3f43">Marketing is where tech meets the people it's for. New work is moving into this chapter shortly. Want to be the first project here?</p>
      <a href="#letter" class="btn btn--dark" data-cursor="hi!"><span>Start a project</span><i>→</i></a><div class="caution caution--2">${"<span>COMING SOON</span> ♡ ".repeat(10)}</div></article>`;
    if (it.type === "steps") return `<article class="spread spread--steps" style="--i:${i}"><div class="spread__text"><p class="kicker">${esc(it.kicker)}</p><h3>${esc(it.title)}</h3><p class="tagline">${esc(it.tagline)}</p>
      <ol class="steps">${it.steps.map(([h, s]) => `<li><b>${esc(h)}</b><span>${esc(s)}</span></li>`).join("")}</ol></div></article>`;
    return `<article class="spread" style="--i:${i}">${media(it)}<div class="spread__text"><p class="kicker">${esc(it.kicker)}</p><h3>${esc(it.title)}</h3><p class="tagline">${esc(it.tagline)}</p><p class="body">${esc(it.body)}</p>
      ${it.stats && it.stats.length ? `<div class="notes-row">${it.stats.map(([b, s]) => `<div class="snote"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join("")}</div>` : ""}
      <ul class="stickers">${(it.tags || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div></article>`;
  }
  function render(i) {
    const t = S.tabs[i], n = S.tabs[(i + 1) % S.tabs.length];
    chapter.style.setProperty("--ch-paper", t.paper);
    chapter.style.setProperty("--ch-color", t.color);
    chapter.style.setProperty("--ch-accent", t.accent);
    $("#chCrumb").textContent = `Chapter 0${i + 1} / 0${S.tabs.length} · ${t.name}`;
    chInner.innerHTML = `<header class="ch-head"><div><span class="ch-no">CHAPTER 0${i + 1}</span><h1 id="chTitle">${esc(t.name)}</h1></div><span class="ch-badge">${esc(t.note)}</span><p class="hand">${esc(t.intro)}</p></header>
      <div class="spreads">${t.items.map(spread).join("")}</div>
      <a class="ch-next" href="#/tab/${n.slug}" style="--next-color:${n.color}" data-cursor="next"><small>Next chapter · 0${((i + 1) % S.tabs.length) + 1}</small><span>${esc(n.name)} →</span></a>`;
    chScroll.scrollTop = 0;
  }
  function openChapter(i, origin, fromBook) {
    const swap = chapter.classList.contains("open");
    current = i; render(i);
    const r = origin ? origin.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const cx = r.left + r.width / 2 + "px", cy = r.top + r.height / 2 + "px";
    chapter.style.setProperty("--cx", cx); chapter.style.setProperty("--cy", cy);
    if (!swap) {
      if (location.hash !== "#/tab/" + S.tabs[i].slug) { history.pushState({ tab: i }, "", "#/tab/" + S.tabs[i].slug); pushed = true; }
      setMenu(false); lock(true);
      chapter.setAttribute("aria-hidden", "false");
    } else history.replaceState({ tab: i }, "", "#/tab/" + S.tabs[i].slug);
    if (!anim) { chapter.classList.add("open"); chapter.style.clipPath = "none"; return; }
    const tl = G.timeline();
    if (fromBook && !swap) tl.to("#bookCover", { rotationY: -155, duration: .7, ease: "power3.inOut" });
    tl.add(() => chapter.classList.add("open"))
      .fromTo(chapter, { clipPath: `circle(0% at ${cx} ${cy})` }, { clipPath: `circle(150% at ${cx} ${cy})`, duration: swap ? .8 : 1, ease: "expo.inOut" })
      .from(".ch-head > *, .spread", { y: 60, opacity: 0, stagger: .08, duration: .9, ease: "power3.out" }, "-=.45")
      .set("#bookCover", { rotationY: 0 });
  }
  function closeChapter(silent) {
    if (!chapter.classList.contains("open")) return;
    const done = () => { chapter.classList.remove("open"); chapter.setAttribute("aria-hidden", "true"); if (!silent) lock(false); };
    if (!silent) { if (pushed) { pushed = false; history.back(); } else history.replaceState(null, "", location.pathname); }
    if (!anim || silent) return done();
    const cx = chapter.style.getPropertyValue("--cx"), cy = chapter.style.getPropertyValue("--cy");
    G.to(chapter, { clipPath: `circle(0% at ${cx} ${cy})`, duration: .8, ease: "expo.inOut", onComplete: done });
  }
  $("#chClose").addEventListener("click", () => closeChapter());
  $("#chNext").addEventListener("click", (e) => openChapter((current + 1) % S.tabs.length, e.currentTarget));
  addEventListener("popstate", () => {
    const i = S.tabs.findIndex((t) => location.hash === "#/tab/" + t.slug);
    if (i > -1) { pushed = false; openChapter(i); } else if (chapter.classList.contains("open")) { pushed = false; closeChapter(true); lock(false); if (anim) G.set(chapter, { clipPath: "circle(0% at 50% 50%)" }); }
  });
  chScroll.addEventListener("scroll", () => {
    const sp = $$(".spread", chInner);
    sp.forEach((el, i) => {
      if (matchMedia("(max-width: 800px)").matches) return;
      let depth = 0;
      for (let k = i + 1; k < sp.length; k++) if (sp[k].getBoundingClientRect().top <= parseFloat(getComputedStyle(sp[k]).top) + 2) depth++;
      el.style.transform = depth ? `scale(${1 - depth * .045})` : "";
      el.style.filter = depth ? `brightness(${1 - depth * .06})` : "";
    });
  }, { passive: true });
  { const i = S.tabs.findIndex((t) => location.hash === "#/tab/" + t.slug); if (i > -1) setTimeout(() => openChapter(i), anim ? 4200 : 0); }

  /* =================== PART 3: journey =================== */
  const J = S.journey, rows = $("#depRows"), tk = $("#tickets");
  const showWhen = makeFlap($("#depWhen"), 8), showDest = makeFlap($("#depDest"), 10);
  rows.innerHTML = J.map((s, i) => `<li><b>${esc(s.when)}</b><span>${esc(s.title)}</span><em>${i === J.length - 1 ? "BOARDING" : "ON TIME"}</em></li>`).join("");
  tk.innerHTML = J.map((s, i) => `<article class="ticket"><div class="ticket__main"><div class="ticket__route"><b>${i ? esc(J[i - 1].code) : "HOME"}</b><i></i><b>${esc(s.code)}</b></div>
    <h3>${esc(s.title)}</h3><p class="where">${esc(s.where)}</p><p>${esc(s.body)}</p></div>
    <div class="ticket__stub"><span>STOP</span><b>0${i + 1}</b><span>${esc(s.when)}</span><div class="ticket__barcode"></div></div></article>`).join("");
  const tickets = $$(".ticket", tk), lis = $$("li", rows);
  let stop = -1;
  function setStop(i, instant) {
    if (i === stop) return;
    const dir = i > stop ? 1 : -1; stop = i;
    showWhen(J[i].when); showDest(J[i].board);
    lis.forEach((li, k) => { li.className = k < i ? "done" : k === i ? "on" : ""; li.querySelector("em").textContent = k < i ? "DEPARTED" : k === i ? "BOARDING" : "ON TIME"; });
    if (!anim || !desktop()) return;
    tickets.forEach((t, k) => {
      const v = k < i ? { y: -140, x: -60, rotation: -10, opacity: 0, scale: .9 } : k === i ? { y: 0, x: 0, rotation: (k % 2 ? 1.5 : -1.5), opacity: 1, scale: 1 } : { y: 120, x: 30, rotation: 6, opacity: 0, scale: .95 };
      G.to(t, { ...v, duration: instant ? 0 : .8, ease: "expo.out", zIndex: k === i ? 2 : 1, delay: k === i && dir ? .05 : 0 });
    });
  }
  const desktop = () => matchMedia("(min-width: 901px)").matches;
  if (anim) {
    const mm = G.matchMedia();
    mm.add("(min-width: 901px)", () => {
      stop = -1; setStop(0, true);
      ScrollTrigger.create({ trigger: ".journey", pin: "#journeyPin", start: "top top", end: () => "+=" + innerHeight * (J.length - .3), scrub: true,
        onUpdate: (st) => setStop(Math.min(J.length - 1, Math.floor(st.progress * J.length))) });
      return () => G.set(tickets, { clearProps: "all" });
    });
    mm.add("(max-width: 900px)", () => {
      stop = -1; setStop(0);
      tickets.forEach((t, k) => {
        G.from(t, { y: 50, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: t, start: "top 88%" } });
        ScrollTrigger.create({ trigger: t, start: "top 60%", onEnter: () => setStop(k), onEnterBack: () => setStop(k) });
      });
    });
  } else setStop(0);

  /* =================== ability card =================== */
  const ab = $("#ability"), card = $("#tcard"), stage = $("#abStage");
  $("#tStats").innerHTML = [["AI &amp; Machine Learning", 88], ["Creativity", 96], 0, ["Communication", 93], ["Marketing", 90]]
    .map((s) => (s ? `<div><span>${s[0]}</span><i>${"●".repeat(Math.round(s[1] / 10))}${"○".repeat(10 - Math.round(s[1] / 10))}</i><b>${s[1]}</b></div>` : `<div style="height:2px;background:rgba(90,56,24,.25);margin:.2rem 0;display:block"></div>`)).join("");
  let rot = { y: 0, x: 0, ty: 0, tx: 0, vy: 0, flip: 0 }, drag = null, raf = 0, embersOn = false;
  const render3d = () => { card.style.transform = `rotateX(${rot.x + rot.tx}deg) rotateY(${rot.y + rot.ty + rot.flip}deg)`; };
  function loop() {
    if (!drag) { rot.y += rot.vy; rot.vy *= .94; }
    render3d(); raf = requestAnimationFrame(loop);
  }
  stage.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    card.style.setProperty("--mx", px * 100 + "%"); card.style.setProperty("--my", py * 100 + "%");
    if (drag) { const dx = e.clientX - drag.x; rot.vy = dx * .5; rot.y += dx * .5; drag.x = e.clientX; return; }
    rot.ty = (px - .5) * 24; rot.tx = -(py - .5) * 24;
  });
  stage.addEventListener("pointerleave", () => { rot.tx = 0; rot.ty = 0; });
  card.addEventListener("pointerdown", (e) => { e.preventDefault(); drag = { x: e.clientX }; card.setPointerCapture(e.pointerId); });
  card.addEventListener("pointerup", () => (drag = null));
  card.addEventListener("dblclick", () => { if (anim) G.to(rot, { flip: rot.flip + 180, duration: .9, ease: "power3.inOut" }); else rot.flip += 180; });
  function embers() {
    const c = $("#embers"), x = c.getContext("2d");
    const size = () => { c.width = innerWidth * devicePixelRatio; c.height = innerHeight * devicePixelRatio; };
    size(); addEventListener("resize", size);
    const ps = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 2.2 + .6, s: Math.random() * .0015 + .0005, w: Math.random() * Math.PI * 2 }));
    (function draw() {
      if (!embersOn) return;
      x.clearRect(0, 0, c.width, c.height);
      ps.forEach((p) => {
        p.y -= p.s; p.w += .02; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); }
        const px = (p.x + Math.sin(p.w) * .01) * c.width, py = p.y * c.height;
        const g = x.createRadialGradient(px, py, 0, px, py, p.r * 4 * devicePixelRatio);
        g.addColorStop(0, "rgba(255,190,140,.9)"); g.addColorStop(1, "rgba(199,114,124,0)");
        x.fillStyle = g; x.beginPath(); x.arc(px, py, p.r * 4 * devicePixelRatio, 0, Math.PI * 2); x.fill();
      });
      requestAnimationFrame(draw);
    })();
  }
  function openCard() {
    ab.classList.add("open"); ab.setAttribute("aria-hidden", "false"); lock(true);
    embersOn = true; embers(); rot = { y: 0, x: 0, ty: 0, tx: 0, vy: 0, flip: 0 };
    cancelAnimationFrame(raf); loop();
    if (!anim) { $("#abLoading").style.display = "none"; stage.style.opacity = 1; return; }
    const n = { v: 0 };
    G.set("#abLoading", { display: "block", opacity: 1 }); G.set(stage, { opacity: 0 });
    G.timeline()
      .to(n, { v: 100, duration: 1.4, ease: "power2.inOut", onUpdate: () => { $("#abBar").style.width = n.v + "%"; $("#abPct").textContent = Math.round(n.v) + "%"; } })
      .to("#abLoading", { opacity: 0, duration: .3 })
      .set("#abLoading", { display: "none" })
      .set(stage, { opacity: 1 })
      .fromTo(rot, { y: -540 }, { y: 0, duration: 1.6, ease: "expo.out" })
      .from(card, { scale: .3, duration: 1.2, ease: "expo.out" }, "<");
  }
  function closeCard() { ab.classList.remove("open"); ab.setAttribute("aria-hidden", "true"); embersOn = false; cancelAnimationFrame(raf); lock(false); }
  $("#abilityBtn").addEventListener("click", openCard);
  $("#abClose").addEventListener("click", closeCard);
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (ab.classList.contains("open")) closeCard(); else if (chapter.classList.contains("open")) closeChapter(); else setMenu(false);
  });

  /* =================== PART 4: letter =================== */
  $("#paperDate").textContent = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  function toast(m) {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = m; document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add("show"));
    setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 600); }, 3600);
  }
  $("#paper").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target), paper = e.target;
    const finish = () => {
      if (S.email) {
        const sub = encodeURIComponent(`A letter from ${f.get("name")}`), body = encodeURIComponent(`${f.get("message")}\n\nLove,\n${f.get("name")} (${f.get("email")})`);
        location.href = `mailto:${S.email}?subject=${sub}&body=${body}`;
        toast("Sealed! Opening your email app ✉");
      } else toast("Sealed and sent ♡ Angel's inbox opens very soon!");
      paper.reset();
    };
    if (!anim) return finish();
    G.timeline({ onComplete: finish })
      .to(paper, { scaleY: .5, scaleX: .6, rotationX: 50, y: 40, duration: .6, ease: "power3.in" })
      .set("#envelope", { opacity: 1, y: 60, x: 0, rotation: 0, scale: 1 })
      .set(".envelope__flap", { rotationX: 180 })
      .to(paper, { y: 120, scale: .3, opacity: 0, duration: .5, ease: "power2.in" })
      .to(".envelope__flap", { rotationX: 0, duration: .45, ease: "power2.inOut" })
      .from(".stamp", { scale: 2.4, opacity: 0, duration: .35, ease: "back.out(3)" })
      .to("#envelope", { x: innerWidth * .6, y: -innerHeight * .7, rotation: 25, scale: .3, opacity: 0, duration: 1, ease: "power3.in", delay: .3 })
      .set(paper, { clearProps: "transform,opacity" })
      .from(paper, { y: 80, opacity: 0, duration: .8, ease: "power3.out" });
  });

  /* =================== extras =================== */
  const totop = $("#totop"), ring = $("#totopRing");
  const onScroll = () => {
    const p = scrollY / (document.documentElement.scrollHeight - innerHeight || 1);
    totop.classList.toggle("show", scrollY > innerHeight * .8);
    ring.style.strokeDashoffset = 113 - 113 * p;
  };
  addEventListener("scroll", onScroll, { passive: true });

  let typed = "";
  addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea")) return;
    typed = (typed + e.key.toLowerCase()).slice(-5);
    if (typed !== "angel" || !anim) return;
    for (let i = 0; i < 46; i++) {
      const h = document.createElement("span"); h.className = "heart-rain"; h.textContent = i % 3 ? "♡" : "✦";
      h.style.left = Math.random() * 100 + "vw"; document.body.appendChild(h);
      G.to(h, { y: innerHeight + 80, x: G.utils.random(-80, 80), rotation: G.utils.random(-200, 200), duration: G.utils.random(2, 4), delay: Math.random() * 1.2, ease: "none", onComplete: () => h.remove() });
    }
    toast("Hi from Angel ♡ you found the secret!");
  });

  if (anim) {
    $$(".work__head > *, .journey__side > .eyebrow, .journey__side > .display, .letter__head > *").forEach((el) =>
      G.from(el, { y: 50, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
    G.from(".paper", { y: 100, rotation: 6, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".letter__desk", start: "top 80%" } });
    G.from(".footer__sign", { yPercent: 50, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".footer", start: "top 90%" } });
    addEventListener("load", () => ScrollTrigger.refresh());
  }
})();
