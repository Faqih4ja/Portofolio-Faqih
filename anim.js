if (!window.gsap || !window.ScrollTrigger) {
  document.body.classList.remove('loading');
  document.getElementById('loader')?.remove();
} else {
gsap.registerPlugin(ScrollTrigger);

/* ---------- 1. Loading screen ---------- */
const messages = document.documentElement.lang === "id" ? ["Sedang memuat...", "Sebentar, ya...", "Hampir selesai...", "Menyiapkan karya...", "Menyusun piksel..."] : ["Working on it...", "Be patient...", "Almost there...", "Don't quit bro", "Loading pixels...", "Brewing coffee...", "Hold on tight..."];
const msgEl = document.querySelector("#loader .loader-msg span");
const pctEl = document.querySelector("#loader .loader-pct");
const barEl = document.querySelector("#loader .loader-bar div");
let lastMsg = -1;

function nextMessage() {
  let i; do { i = Math.floor(Math.random() * messages.length); } while (i === lastMsg);
  lastMsg = i;
  gsap.timeline()
    .to(msgEl, { yPercent: -100, opacity: 0, duration: .3, ease: "power2.in" })
    .call(() => (msgEl.textContent = messages[i]))
    .fromTo(msgEl, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .35, ease: "power2.out" });
}
nextMessage();
const msgTimer = setInterval(nextMessage, 900);

gsap.from("#loader .loader-name span", { yPercent: 110, stagger: .04, duration: .7, ease: "power4.out" });

const progress = { v: 0 };
let pageLoaded = document.readyState === "complete";
window.addEventListener("load", () => (pageLoaded = true));

// progress berjalan sampai 90%, sisanya menunggu halaman selesai dimuat
gsap.to(progress, { v: 90, duration: 2.6, ease: "power1.inOut", onUpdate: renderProgress, onComplete: waitForLoad });
function renderProgress() {
  pctEl.textContent = Math.round(progress.v) + "%";
  barEl.style.width = progress.v + "%";
}
function waitForLoad() {
  if (!pageLoaded) return setTimeout(waitForLoad, 100);
  gsap.to(progress, { v: 100, duration: .5, ease: "power2.out", onUpdate: renderProgress, onComplete: hideLoader });
}
function hideLoader() {
  clearInterval(msgTimer);
  msgEl.textContent = document.documentElement.lang === "id" ? "Selamat datang!" : "Welcome!";
  gsap.timeline({ onComplete: () => { document.body.classList.remove("loading"); document.getElementById("loader").remove(); ScrollTrigger.refresh(); } })
    .to("#loader .loader-name span", { yPercent: -110, stagger: .03, duration: .5, ease: "power3.in" }, .3)
    .to(".loader-curtain", { y: "0%", duration: .6, ease: "power3.inOut" }, .4)
    .set("#loader", { display: "none" })
    .to(".loader-curtain", { y: "-100%", duration: .7, ease: "power3.inOut" })
    .add(introAnimation, "-=.4");
}

/* ---------- 2. Animasi pembuka hero ---------- */
const heroName = document.querySelector("#Home h1");
heroName.innerHTML = heroName.textContent.trim().split(" ")
  .map(w => `<span class="word"><span>${w}</span></span>`).join(" ");
const heroImg = document.querySelector("#Home img");
heroImg.classList.add("hero-photo");
gsap.set([".navbar", heroImg, "#Home .lead"], { autoAlpha: 0 });
gsap.set("#Home h1 .word > span", { yPercent: 110 });

function introAnimation() {
  const tl = gsap.timeline();
  tl.fromTo(".navbar", { y: -80, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .8, ease: "power3.out" })
    .fromTo(heroImg, { scale: .6, autoAlpha: 0, rotate: -15 }, { scale: 1, autoAlpha: 1, rotate: 0, duration: 1, ease: "back.out(1.7)" }, "-=.5")
    .to("#Home h1 .word > span", { yPercent: 0, stagger: .1, duration: .8, ease: "power4.out" }, "-=.6")
    .fromTo("#Home .lead", { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7, ease: "power2.out" }, "-=.4")
    .add(typeRoles, "-=.2");
  return tl;
}

// teks peran diketik satu per satu
function typeRoles() {
  const lead = document.querySelector("#Home .lead");
  const full = lead.textContent.trim();
  const initialLanguage = document.documentElement.lang;
  lead.textContent = "";
  const obj = { n: 0 };
  const typing = gsap.to(obj, { n: full.length, duration: full.length * .035, ease: "none",
    onUpdate: () => {
      if (document.documentElement.lang !== initialLanguage) return typing.kill();
      lead.textContent = full.slice(0, Math.round(obj.n));
    } });
}

/* ---------- 3. Parallax hero ---------- */
gsap.to(".jumbotron", { backgroundPositionY: "70%", ease: "none",
  scrollTrigger: { trigger: "#Home", start: "top top", end: "bottom top", scrub: true } });
gsap.to("#Home .container", { y: 80, opacity: .3, ease: "none",
  scrollTrigger: { trigger: "#Home", start: "top top", end: "bottom top", scrub: true } });

/* ---------- 4. Section muncul saat di-scroll ---------- */
document.querySelectorAll("section:not(#Home) > .container").forEach(box => {
  box.classList.add("gs-lock");
  gsap.from(box, {
    y: 80, autoAlpha: 0, duration: 1, ease: "power3.out",
    scrollTrigger: { trigger: box, start: "top 85%" },
    onComplete: () => { box.classList.remove("gs-lock"); gsap.set(box, { clearProps: "transform" }); },
  });
});

// paragraf About masuk dari kiri dan kanan
gsap.from("#About .about-text", { x: -60, stagger: .2, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: "#About", start: "top 70%" } });


/* ---------- 5. Skill bar terisi + angka berhitung ---------- */
document.querySelectorAll(".progress-bar").forEach(bar => {
  const target = parseInt(bar.style.width);
  bar.style.width = "0%"; bar.textContent = "0%";
  const n = { v: 0 };
  gsap.to(n, {
    v: target, duration: 1.6, ease: "power2.out",
    scrollTrigger: { trigger: bar, start: "top 90%" },
    onUpdate: () => { bar.style.width = n.v + "%"; bar.textContent = Math.round(n.v) + "%"; },
  });
});
gsap.from(".skill-item", { x: -40, autoAlpha: 0, stagger: .15, duration: .8, ease: "power2.out", scrollTrigger: { trigger: "#Skills", start: "top 70%" } });

/* ---------- 6. Kartu project muncul bergantian + efek tilt 3D ---------- */
gsap.set("#Project .col-md-4", { autoAlpha: 0 });
ScrollTrigger.batch("#Project .col-md-4", {
  start: "top 90%",
  onEnter: els => gsap.fromTo(els, { y: 60, autoAlpha: 0, scale: .95 }, { y: 0, autoAlpha: 1, scale: 1, stagger: .12, duration: .8, ease: "power3.out" }),
});

document.querySelectorAll(".card-project").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    gsap.to(card, { rotationY: x * 10, rotationX: -y * 10, transformPerspective: 800, duration: .4, ease: "power2.out" });
  });
  card.addEventListener("mouseleave", () => gsap.to(card, { rotationY: 0, rotationX: 0, duration: .6, ease: "power3.out" }));
});

/* ---------- 7. Footer ---------- */
gsap.from("footer .contact-card, footer h2, footer h5, footer p", {
  y: 30, autoAlpha: 0, stagger: .08, duration: .6, ease: "power2.out",
  scrollTrigger: { trigger: "footer", start: "top 85%" },
});

/* ---------- 8. Progress scroll + kursor lingkaran ---------- */
gsap.to("#scroll-progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: .3 } });

const dot = document.querySelector(".cursor-dot");
const moveX = gsap.quickTo(dot, "x", { duration: .35, ease: "power3" });
const moveY = gsap.quickTo(dot, "y", { duration: .35, ease: "power3" });
window.addEventListener("mousemove", e => { moveX(e.clientX); moveY(e.clientY); });
document.querySelectorAll("a, button, .card-project").forEach(el => {
  el.addEventListener("mouseenter", () => gsap.to(dot, { scale: 1.8, duration: .3 }));
  el.addEventListener("mouseleave", () => gsap.to(dot, { scale: 1, duration: .3 }));
});


/* ---------- 10. Lightbox layar penuh + zoom ---------- */
const lb = document.getElementById("lightbox"), lbImg = document.getElementById("lbImg"), lbPct = document.getElementById("lbPct");
const view = { s: 1, x: 0, y: 0 };
const apply = (anim = true) => {
  gsap.to(lbImg, { xPercent: -50, yPercent: -50, x: view.x, y: view.y, scale: view.s, duration: anim ? .3 : 0, ease: "power2.out" });
  lbPct.textContent = Math.round(view.s * 100) + "%";
};
function zoomTo(s, cx, cy) {
  s = Math.min(6, Math.max(1, s));
  if (cx !== undefined) {          // zoom ke arah titik mouse
    const dx = cx - innerWidth / 2 - view.x, dy = cy - innerHeight / 2 - view.y;
    view.x -= dx * (s / view.s - 1); view.y -= dy * (s / view.s - 1);
  }
  view.s = s;
  if (s === 1) { view.x = 0; view.y = 0; }
  apply();
}
function openLightbox(src) {
  lbImg.src = src; Object.assign(view, { s: 1, x: 0, y: 0 });
  gsap.set(lb, { display: "block" });
  apply(false);
  gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: .3 });
  gsap.fromTo(lbImg, { scale: .85 }, { scale: 1, duration: .45, ease: "back.out(1.6)" });
}
function closeLightbox() { gsap.to(lb, { opacity: 0, duration: .25, onComplete: () => gsap.set(lb, { display: "none" }) }); }

document.getElementById("modalImage").addEventListener("click", e => openLightbox(e.target.src));
lb.addEventListener("wheel", e => { e.preventDefault(); zoomTo(view.s * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); }, { passive: false });
lbImg.addEventListener("dblclick", e => zoomTo(view.s > 1 ? 1 : 2.5, e.clientX, e.clientY));
lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
lb.querySelectorAll("[data-z]").forEach(b => b.addEventListener("click", () => {
  const z = b.dataset.z;
  if (z === "in") zoomTo(view.s * 1.4); else if (z === "out") zoomTo(view.s / 1.4);
  else if (z === "reset") zoomTo(1); else closeLightbox();
}));
document.addEventListener("keydown", e => {
  if (lb.style.display !== "block") return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "+" || e.key === "=") zoomTo(view.s * 1.4);
  if (e.key === "-") zoomTo(view.s / 1.4);
});

// geser gambar (mouse & sentuh), plus pinch-zoom di HP
const pts = new Map(); let last = null, pinch = null;
lbImg.addEventListener("pointerdown", e => { lbImg.setPointerCapture(e.pointerId); pts.set(e.pointerId, e); lbImg.classList.add("dragging"); last = { x: e.clientX, y: e.clientY }; });
lbImg.addEventListener("pointermove", e => {
  if (!pts.has(e.pointerId)) return;
  pts.set(e.pointerId, e);
  if (pts.size === 2) {
    const [a, b] = [...pts.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    if (pinch) { view.s = Math.min(6, Math.max(1, view.s * d / pinch)); apply(false); }
    pinch = d; return;
  }
  if (view.s > 1 && last) { view.x += e.clientX - last.x; view.y += e.clientY - last.y; apply(false); }
  last = { x: e.clientX, y: e.clientY };
});
const endPtr = e => { pts.delete(e.pointerId); pinch = null; last = null; if (!pts.size) lbImg.classList.remove("dragging"); };
lbImg.addEventListener("pointerup", endPtr); lbImg.addEventListener("pointercancel", endPtr);

}
