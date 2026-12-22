const Pt = `
:host{position:fixed;right:var(--ox);bottom:var(--oy);z-index:2147483000;display:block;width:var(--w);height:var(--h);-webkit-tap-highlight-color:transparent;--vd-label-brightness:.7}
:host([corner=bottom-left]){right:auto;left:var(--ox)}
:host([corner=top-right]){bottom:auto;top:var(--oy)}
:host([corner=top-left]){right:auto;bottom:auto;left:var(--ox);top:var(--oy)}
:host([corner=inline]),:host([corner=static]){position:relative;right:auto;bottom:auto;left:auto;top:auto;display:inline-block;vertical-align:bottom;z-index:auto}
:host([hidden]){display:none}
.w{position:absolute;inset:0}
.st{position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none;user-select:none}
.st>*,.arm>img{position:absolute;left:0;top:0;-webkit-user-drag:none}
.fl{border-radius:50%;background:rgba(0,0,0,.2)}
.rec{transform-origin:0 0;visibility:hidden}
.rec>*{position:absolute;left:0;top:0}
.lb{border-radius:50%;background:#1d1d1f center/cover no-repeat;filter:brightness(var(--vd-label-brightness))}
.gh{opacity:0;transform-origin:50% 50%}
.sh{mix-blend-mode:screen;opacity:0}
.arm{inset:0;isolation:isolate}
.arm>img{opacity:0;mix-blend-mode:plus-lighter}
.hit{position:absolute;left:0;top:0;width:var(--w);height:var(--h);margin:0;padding:0;border:0;background:none;cursor:pointer;border-radius:14px;outline:none;color:inherit;font:inherit}
.hit:focus-visible{box-shadow:0 0 0 2px #fff,0 0 0 4px #0A84FF}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.hl{position:absolute;left:0;top:0;width:688px;height:444px;transform-origin:0 0;pointer-events:none;color:#fff;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;font-synthesis:none}
.tip{position:absolute;left:0;top:0;background:#0B0B0C;border-radius:36px;box-shadow:0 8px 24px rgba(0,0,0,.18)}
.tip>i{position:absolute;bottom:-18px;width:40px;height:40px;background:#0B0B0C;border-radius:5px;transform:rotate(45deg)}
.tip.flip>i{bottom:auto;top:-18px}
.clip{position:absolute;inset:0;overflow:hidden;border-radius:inherit}
.lay{position:absolute;left:0;top:0;display:flex;align-items:center;white-space:nowrap}
.A{padding:30px 48px;font-size:52px;font-weight:500;letter-spacing:-.01em;line-height:1.2}
.pi{display:none;flex:none;width:.664em;height:.73em;margin-right:.28em;fill:currentColor;stroke:currentColor;stroke-width:2.2;stroke-linejoin:round}
.icon .pi{display:block}
.B{gap:26px;padding:22px 24px 22px 22px}
.cv{width:96px;height:96px;border-radius:16px;flex:none;background:#2a2a2d center/cover no-repeat}
.tx{display:flex;flex-direction:column;min-width:0}
.ti{display:block;font-size:46px;font-weight:600;letter-spacing:-.015em;line-height:1.1;max-width:520px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tx s{display:block;text-decoration:none;font-size:36px;font-weight:500;color:rgba(255,255,255,.58);line-height:1.15;margin-top:4px;max-width:520px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ring{width:88px;height:88px;flex:none;margin-left:6px}
.rt{fill:none;stroke:rgba(255,255,255,.2);stroke-width:5}
.rp{fill:none;stroke:#fff;stroke-width:5;stroke-linecap:round}
.ring g{fill:#fff}
.gy path{stroke:#fff;stroke-width:2.2;stroke-linejoin:round}
.gy,.paused .gz{display:none}
.paused .gy{display:inline}
.dg{font-variant-numeric:tabular-nums}
.dg .c{display:inline-block;position:relative;vertical-align:top}
.dg.m-roll .c,.dg.m-drop .c{overflow:hidden}
.dg .c>span{display:inline-block}
.dg .c>.o{position:absolute;left:0;top:0}
`, nt = (r) => `
${r} .tip,${r} .tip>i{background:#2A2A2D}
${r} .tip{box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.1),inset 0 2px 0 rgba(255,255,255,.05),0 12px 32px rgba(0,0,0,.55)}
${r} .tip>i{box-shadow:inset -1.5px -1.5px 0 rgba(255,255,255,.1)}
${r} .fl{background:rgba(0,0,0,.7)}`, xt = (r) => `
${r} .fl{display:none}
${r} .tip{box-shadow:none}`, ot = (r) => `${xt(r)}
${r} .tip{box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.1),inset 0 2px 0 rgba(255,255,255,.05)}`, qt = nt(":host([theme=dark])") + `@media (prefers-color-scheme:dark){${nt(":host([theme=auto])")}}` + xt(":host([shadow=off])") + ot(":host([theme=dark][shadow=off])") + `@media (prefers-color-scheme:dark){${ot(":host([theme=auto][shadow=off])")}}`, L = (r, t = 0, e = 1) => Math.min(e, Math.max(t, r)), C = (r, t, e) => r + (t - r) * e, $ = (r, t, e) => r == null ? 0 : L((r - t) / (e - t)), q = (r) => r < 0.5 ? 4 * r * r * r : 1 - Math.pow(-2 * r + 2, 3) / 2, N = (r) => 1 - Math.pow(1 - r, 3);
function kt(r, t, e, s) {
  const i = 3 * r, a = 3 * (e - r) - i, n = 1 - i - a, o = 3 * t, l = 3 * (s - t) - o, u = 1 - o - l, c = (f) => ((n * f + a) * f + i) * f, m = (f) => ((u * f + l) * f + o) * f;
  return (f) => {
    if (f <= 0) return 0;
    if (f >= 1) return 1;
    let y = 0, g = 1, h = f;
    for (let x = 0; x < 24; x++) {
      const w = c(h);
      if (Math.abs(w - f) < 1e-5) break;
      w < f ? y = h : g = h, h = (y + g) / 2;
    }
    return m(h);
  };
}
const P = kt(0.23, 1, 0.32, 1), H = kt(0.77, 0, 0.175, 1);
function z(r, t, e) {
  if (r <= 0) return 0;
  const s = e * Math.sqrt(1 - t * t);
  return 1 - Math.exp(-t * e * r) * (Math.cos(s * r) + t * e / s * Math.sin(s * r));
}
const Ct = (r) => {
  const t = Math.max(0, Math.floor(r || 0));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}, ht = (r) => new Promise((t) => setTimeout(t, r * 1e3)), lt = /^-?(\d+\.?\d*|\.\d+)(px|%|r?em|v[wh])?$/;
function Nt(r, t = "24px") {
  const e = (r || "").trim().split(/\s+/).filter(Boolean);
  if (!e.length || e.length > 2 || !e.every((i) => lt.test(i))) return [t, t];
  const s = e.map((i) => {
    const a = lt.exec(i);
    return (i[0] === "-" ? "-" : "") + a[1].replace(/\.$/, "") + (a[2] || "px");
  });
  return [s[0], s[1] || s[0]];
}
const Rt = "cubic-bezier(.23,1,.32,1)";
class Bt {
  constructor(t, e, s = !1) {
    this.el = t, this.mode = e, this.reduced = s, this.cur = "", t.classList.add("dg", "m-" + e);
  }
  set(t) {
    if (t === this.cur) return;
    const e = this.cur, s = this.el;
    if (this.cur = t, this.mode === "instant" || this.reduced || e.length !== t.length || !s.animate) {
      s.innerHTML = [...t].map((i) => `<span class="c"><span>${i}</span></span>`).join("");
      return;
    }
    [...t].forEach((i, a) => {
      if (i === e[a]) return;
      const n = s.children[a], o = n.lastElementChild, l = document.createElement("span");
      l.textContent = i;
      for (const u of [...n.children]) u !== o && u.remove();
      o.classList.add("o"), n.appendChild(l), this.fx(n, o, l);
    });
  }
  fx(t, e, s) {
    const i = (n, o, l = {}) => n.animate(o, { duration: 300, easing: Rt, fill: "both", ...l }), a = () => e.remove();
    switch (this.mode) {
      case "roll":
        i(e, [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }]).onfinish = a, i(s, [{ transform: "translateY(100%)" }, { transform: "translateY(0)" }]);
        break;
      case "blur":
        i(e, [{ opacity: 1, filter: "blur(0)", transform: "none" }, { opacity: 0, filter: "blur(4px)", transform: "translateY(-.2em) scale(.92)" }], { duration: 280, easing: "ease-out" }).onfinish = a, i(s, [{ opacity: 0, filter: "blur(4px)", transform: "translateY(.2em) scale(.92)" }, { opacity: 1, filter: "blur(0)", transform: "none" }], { duration: 280, delay: 40, easing: "ease-out" });
        break;
      case "drop":
        i(e, [{ opacity: 1, filter: "blur(0)", transform: "none" }, { opacity: 0, filter: "blur(3.5px)", transform: "translateY(.45em)" }], { duration: 200, easing: "ease-in" }).onfinish = a, i(s, [
          { opacity: 0, filter: "blur(3.5px)", transform: "translateY(-.6em)" },
          { offset: 0.6, opacity: 1, filter: "blur(0)", transform: "translateY(.05em)" },
          { offset: 0.82, transform: "translateY(-.012em)" },
          { opacity: 1, filter: "blur(0)", transform: "none" }
        ], { duration: 260, easing: "linear" });
        break;
      case "flip":
        t.style.perspective = "2.2em", i(e, [{ transform: "rotateX(0)" }, { transform: "rotateX(90deg)" }], { duration: 160, easing: "ease-in" }).onfinish = a, i(s, [{ opacity: 0, transform: "rotateX(-90deg)" }, { offset: 0.01, opacity: 1, transform: "rotateX(-90deg)" }, { opacity: 1, transform: "rotateX(0)" }], { duration: 160, delay: 160, easing: "ease-out" });
        break;
    }
  }
}
const F = 2 * Math.PI * 41.5, It = '<g class="gz" transform="translate(29 29) scale(1.25)"><rect x="5.2" y="3.6" width="4.9" height="16.8" rx="1.5"/><rect x="13.9" y="3.6" width="4.9" height="16.8" rx="1.5"/></g>', Ut = '<g class="gy" transform="translate(33 30.25) scale(1.25)"><path d="M2.2 2.2 L18.8 11 L2.2 19.8 Z"/></g>', Ot = `<svg class="ring" viewBox="0 0 88 88" aria-hidden="true"><circle class="rt" cx="44" cy="44" r="41.5"/><circle class="rp" cx="44" cy="44" r="41.5" transform="rotate(-90 44 44)" stroke-dasharray="0 ${F}"/>${It}${Ut}</svg>`, Ht = '<svg class="pi" viewBox="0 0 20 22" aria-hidden="true"><path d="M2.2 2.2 L18.8 11 L2.2 19.8 Z"/></svg>', zt = '<span class="ar"></span><span class="dot"> · </span><span class="tm"></span>', jt = `<div class="lay A">${Ht}<span class="cp"></span></div>`, Dt = `<i></i><div class="clip">${jt}<div class="lay B"><div class="cv"></div><div class="tx"><b class="ti"></b><s>${zt}</s></div>${Ot}</div></div>`, Gt = {
  rise: (r, t) => ({ ap: N($(r, 0, 0.3)), mp: q($(t, 0, 0.5)), fa: 1 - N($(t, 0, 0.22)), fb: N($(t, 0.1, 0.45)) }),
  stagger: (r, t) => ({ ap: P($(r, 0, 0.2)), mp: H($(t, 0, 0.42)), fa: 1 - P($(t, 0, 0.12)), fb: P($(t, 0.14, 0.5)) }),
  bloom: (r, t) => ({ ap: P($(r, 0, 0.26)), mp: H($(t, 0, 0.45)), fa: 1 - P($(t, 0, 0.2)), fb: P($(t, 0.12, 0.46)) }),
  spring: (r, t) => ({ ap: z(r, 0.55, 22), mp: t == null ? 0 : z(t, 0.72, 14), fa: 1 - P($(t, 0, 0.14)), fb: t == null ? 0 : z(t - 0.1, 0.6, 20) }),
  mask: (r, t) => ({ ap: P($(r, 0, 0.3)), mp: H($(t, 0, 0.45)), fa: 1 - q($(t, 0, 0.25)), fb: q($(t, 0.15, 0.5)) })
};
class Ft {
  constructor(t, e, s, i) {
    this.motion = e, this.A = null, this.B = null, this.digits = [], this.vis = !1, this.tShow = 0, this.tHide = -1, this.tMorph = -1, this.b = !1, this.bAtShow = !1, this.sz = [0, 0, 0, 0], this.dirty = !0, this.key = "", this.tmLen = 0, this.prog = -1;
    const a = this.el = document.createElement("div");
    a.className = "tip", a.innerHTML = Dt, this.A = a.querySelector(".A"), this.B = a.querySelector(".B"), a.style.display = "none", a.setAttribute("aria-hidden", "true"), this.digits = [...a.querySelectorAll(".tm")].map((n) => new Bt(n, s, i)), t.appendChild(a);
  }
  q(t) {
    return this.el.querySelectorAll(t);
  }
  fill(t) {
    const e = [t.title, t.artist, t.cover, t.copy, t.icon].join("");
    e !== this.key && (this.key = e, this.dirty = !0, this.q(".cp").forEach((a) => a.textContent = t.copy), this.q(".ti").forEach((a) => a.textContent = t.title), this.q(".ar").forEach((a) => a.textContent = t.artist), this.q(".dot").forEach((a) => a.style.display = t.artist ? "" : "none"), this.q(".cv").forEach((a) => a.style.backgroundImage = t.cover ? `url("${t.cover.replace(/"/g, "%22")}")` : ""), this.el.classList.toggle("icon", t.icon));
    const s = Ct(t.pos);
    s.length !== this.tmLen && (this.tmLen = s.length, this.dirty = !0);
    for (const a of this.digits) a.set(s);
    this.el.classList.toggle("paused", t.paused), this.el.classList.toggle("b", this.b);
    const i = t.dur > 0 ? L(t.pos / t.dur) : 0;
    Math.abs(i - this.prog) > 1e-4 && (this.prog = i, this.q(".rp").forEach((a) => a.setAttribute("stroke-dasharray", `${F * i} ${F}`)));
  }
  /** Draws one frame; true while it is still animating. */
  update(t, e) {
    if (e.want && !this.vis && this.tHide < 0 && (this.vis = !0, this.tShow = t, this.b = this.bAtShow = e.b, this.tMorph = -1, this.key = "", this.dirty = !0, this.el.style.display = "block"), this.vis && this.tHide < 0 && (!e.want || !e.b && this.b) && (this.tHide = t), this.tHide >= 0 && t - this.tHide >= 0.2)
      return this.tHide = -1, this.vis = !1, this.el.style.display = "none", e.want;
    if (!this.vis) return !1;
    this.tHide < 0 && e.b && !this.b && (this.b = !0, this.tMorph = t, this.key = ""), this.fill(e);
    const s = t - this.tShow, i = this.b ? this.tMorph < 0 ? 9 : t - this.tMorph : null, a = this.tHide >= 0 ? 1 - (t - this.tHide) / 0.2 : 1;
    return this.box(e, s, i, a), this.tHide >= 0 || s < 2.2 || i != null && i < 1.3;
  }
  box(t, e, s, i) {
    const a = this.A, n = this.B, o = this.el.style, l = this.motion, u = t.reduced, c = Gt[u ? "rise" : l](e, s);
    this.b || (c.mp = 0, c.fa = 1, c.fb = 0), this.dirty && (this.sz = [a.offsetWidth, a.offsetHeight, n.offsetWidth, n.offsetHeight], this.dirty = !1);
    const [m, f, y, g] = this.sz, h = C(m, y, c.mp), x = C(f, g, c.mp), [w, E] = t.anchor, p = L(w - h / 2, t.vp[0], Math.max(t.vp[0], t.vp[1] - h)), v = t.flip ? E + 24 : E - 24 - x, b = L(w - p, 36, h - 36), A = t.flip ? -18 : x + 18;
    this.el.firstElementChild.style.left = b - 20 + "px", this.el.classList.toggle("flip", t.flip);
    let S = c.ap, d = "", k = "", M = "";
    if (!u) switch (l) {
      case "rise":
        d = `translateY(${(1 - c.ap) * 12}px) scale(${0.94 + 0.06 * c.ap})`;
        break;
      case "stagger":
        d = `scale(${0.96 + 0.04 * c.ap})`;
        break;
      case "bloom":
        d = `scale(${0.9 + 0.1 * c.ap})`, k = c.ap < 1 ? `blur(${(1 - c.ap) * 10}px)` : "";
        break;
      case "spring":
        d = `scale(${0.86 + 0.14 * c.ap})`, S = L(c.ap * 3);
        break;
      case "mask":
        S = 1, M = c.ap < 1 ? `circle(${c.ap * Math.hypot(Math.max(b, h - b), Math.max(A, x - A)) + 1}px at ${b}px ${A}px)` : "";
        break;
    }
    Object.assign(o, { left: p + "px", top: v + "px", width: h + "px", height: x + "px", opacity: String(S * i), transform: d, transformOrigin: `${b}px ${A}px`, filter: k, clipPath: M }), a.style.left = (h - m) / 2 + "px", a.style.top = (x - f) / 2 + "px", n.style.left = (h - y) / 2 + "px", n.style.top = (x - g) / 2 + "px", this.layers(c, s, y, u);
  }
  layers(t, e, s, i) {
    const a = this.A.style, n = this.B.style, o = i ? "fade" : this.motion;
    if (a.opacity = String(L(t.fa)), n.opacity = String(L(t.fb)), a.filter = a.transform = n.filter = n.transform = "", n.webkitMaskImage = n.maskImage = "", o === "rise")
      a.filter = t.fa < 1 ? `blur(${(1 - t.fa) * 6}px)` : "", a.transform = `scale(${0.96 + 0.04 * t.fa})`, n.transform = `translateY(${(1 - t.fb) * 8}px)`;
    else if (o === "bloom")
      a.transform = `scale(${0.9 + 0.1 * t.fa})`, a.filter = t.fa < 1 ? `blur(${(1 - t.fa) * 6}px)` : "", n.transform = `scale(${0.9 + 0.1 * t.fb})`, n.filter = t.fb < 1 ? `blur(${(1 - t.fb) * 6}px)` : "";
    else if (o === "spring")
      a.transform = `scale(${0.86 + 0.14 * t.fa})`, n.transform = `scale(${0.86 + 0.14 * t.fb})`, n.opacity = String(L(t.fb * 3));
    else if (o === "mask") {
      n.opacity = this.b ? "1" : "0";
      const l = t.fb * (s + 56);
      n.webkitMaskImage = n.maskImage = t.fb < 1 ? `linear-gradient(90deg,#000 ${l - 56}px,transparent ${l}px)` : "";
    }
    o === "stagger" && (n.opacity = this.b ? "1" : "0", [...this.B.children].forEach((l, u) => {
      const c = e == null ? 0 : P($(e, 0.14 + 0.05 * u, 0.44 + 0.05 * u)), m = l.style;
      m.opacity = String(c), m.transform = `translateY(${(1 - c) * 10}px)`, m.filter = c < 1 ? `blur(${(1 - c) * 3}px)` : "";
    }));
  }
}
function Yt(r, t, e) {
  const s = { ...e };
  t === "ENTER" && (s.hovered = !0), t === "LEAVE" && (s.hovered = !1);
  const i = () => s.hovered ? "hover" : "idle", a = (o) => ({ state: o, ctx: s, changed: o !== r }), n = (o) => (s.reason = o, a("ended"));
  switch (r) {
    case "idle":
    case "hover":
      if (t === "ENTER" || t === "LEAVE") return a(i());
      if (t === "TOGGLE" || t === "RESUME") return a("loading");
      break;
    case "loading":
      if (t === "LOADED") return a("playing");
      if (t === "ERROR" || t === "STOP") return a(i());
      break;
    case "playing":
      if (t === "TOGGLE" || t === "PAUSE") return a("paused");
      if (t === "END") return n("end");
      if (t === "STOP") return n("stop");
      if (t === "NEXT") return n("next");
      break;
    case "paused":
      if (t === "TOGGLE" || t === "RESUME") return a("playing");
      if (t === "STOP") return n("stop");
      if (t === "NEXT") return n("next");
      break;
    case "ended":
      if (t === "RETURNED") {
        const o = s.reason !== "stop" && s.hasNext;
        return s.reason = void 0, a(o ? "loading" : i());
      }
      break;
  }
  return { state: r, ctx: s, changed: !1 };
}
const vt = {
  tap: [0.06, [{ f: 1350, tau: 6e-3, g: 1 }, { f: 380, tau: 0.01, g: 0.55 }, { n: "lp", fc: 6e3, a: 2e-4, tau: 8e-4, g: 0.6, nd: 4e-3 }], -6],
  pop: [0.09, [{ f: 1e3, f1: 420, tau: 0.018, a: 1e-3, g: 1 }, { f: 2e3, f1: 840, tau: 0.01, g: 0.12 }], -6],
  force: [0.08, [{ f: 3200, tau: 16e-4, g: 1 }, { f: 160, tau: 0.014, a: 1e-3, g: 0.9 }, { f: 900, tau: 4e-3, g: 0.35 }], -6],
  needle: [0.35, [
    { f: 90, f1: 60, tau: 0.06, a: 3e-3, g: 1 },
    { f: 180, f1: 120, tau: 0.035, g: 0.45 },
    { f: 270, f1: 180, tau: 0.02, g: 0.2 },
    { n: "hp", fc: 2e3, tau: 1e-3, g: 0.08, nd: 3e-3 },
    { n: "bp", fc: 900, a: 4e-3, tau: 0.025, g: 0.05, nd: 0.08 }
  ], -13, 2e-3, 0.03],
  groove: [0.1, [{ f: 110, f1: 70, tau: 0.018, a: 1e-3, g: 1 }, { n: "hp", fc: 1500, tau: 12e-4, g: 0.45, nd: 4e-3 }], -22]
}, ct = { classic: "click.wav", tick: "click-tick.wav", key: "click-key.wav", arm: "arm-lift.wav" };
function Zt(r, t) {
  const [e, s, i, a = 5e-4, n = 0.01] = vt[r], o = Math.round(e * t), l = new Float32Array(o);
  let u = 7;
  const c = () => (u = u * 16807 % 2147483647) / 10737418235e-1 - 1;
  for (const h of s) {
    const x = h.fc ? 1 - Math.exp(-2 * Math.PI * h.fc / t) : 1, w = h.nd ? Math.min(o, Math.round(h.nd * t)) : o;
    let E = 0, p = 0, v = 0;
    for (let b = 0; b < w; b++) {
      const A = b / t, S = (h.a ? Math.min(1, A / h.a) : 1) * Math.exp(-A / h.tau);
      let d;
      if (h.n) {
        const k = c();
        p += x * (k - p), d = h.n === "lp" ? p : h.n === "hp" ? k - p : v += x * (k - p - v);
      } else {
        const k = h.f1 != null ? h.f1 + (h.f - h.f1) * Math.exp(-A / 0.012) : h.f;
        E += 2 * Math.PI * k / t, d = Math.sin(E);
      }
      l[b] += d * S * h.g;
    }
  }
  let m = 0;
  for (const h of l) m = Math.max(m, Math.abs(h));
  const f = m ? 10 ** (i / 20) / m : 0, y = Math.max(1, a * t), g = Math.max(1, n * t);
  for (let h = 0; h < o; h++) l[h] *= f * Math.min(1, h / y, (o - 1 - h) / g);
  return l;
}
class Xt {
  constructor(t) {
    this.base = t, this.ctx = null, this.on = !0, this.buf = /* @__PURE__ */ new Map();
  }
  /** Creates the context once the page has had a user gesture (no console warnings before that). */
  wake(t = !1) {
    if (!this.on) return null;
    const e = navigator.userActivation;
    if (!this.ctx && (t || !e || e.hasBeenActive)) {
      const s = window.AudioContext || window.webkitAudioContext;
      s && (this.ctx = new s());
    }
    return this.ctx && this.ctx.state !== "running" && this.ctx.resume().catch(() => {
    }), this.ctx;
  }
  load(t) {
    const e = this.ctx;
    if (!(!e || this.buf.has(t))) {
      if (ct[t])
        this.buf.set(t, fetch(this.base + ct[t]).then((s) => s.arrayBuffer()).then((s) => e.decodeAudioData(s)).then((s) => (this.buf.set(t, s), s), () => (this.buf.set(t, null), null)));
      else if (vt[t]) {
        const s = Zt(t, e.sampleRate), i = e.createBuffer(1, s.length, e.sampleRate);
        i.getChannelData(0).set(s), this.buf.set(t, i);
      }
    }
  }
  play(t, e = 1) {
    const s = this.wake();
    if (!s || !this.on || s.state !== "running") return;
    this.load(t);
    const i = this.buf.get(t), a = performance.now();
    if (i instanceof Promise) {
      i.then((l) => {
        l && performance.now() - a < 150 && this.play(t, e);
      });
      return;
    }
    if (!i) return;
    const n = s.createBufferSource(), o = s.createGain();
    n.buffer = i, o.gain.value = e, n.connect(o).connect(s.destination), n.start();
  }
}
function Kt(r, t) {
  return new Promise((e) => {
    const s = performance.now(), i = r.volume, a = () => {
      const n = Math.min(1, (performance.now() - s) / (t * 1e3));
      r.volume = i * (1 - n), n < 1 ? setTimeout(a, 16) : e();
    };
    a();
  });
}
class Wt {
  constructor() {
    this.kind = "audio", this.a = new Audio(), this.live = !1, this.gain = 1, this.onended = () => {
    }, this.a.preload = "metadata", this.a.addEventListener("ended", () => {
      this.live = !1, this.onended();
    });
  }
  setGain(t) {
    this.gain = t, this.live && (this.a.volume = t);
  }
  set src(t) {
    this.a.getAttribute("src") !== t && (this.a.src = t);
  }
  ready() {
    const t = this.a;
    return t.preload = "auto", new Promise((e, s) => {
      if (t.readyState >= 3) return e();
      const i = () => {
        n(), e();
      }, a = () => {
        n(), s(t.error || new Error("Audio failed to load"));
      }, n = () => {
        t.removeEventListener("canplay", i), t.removeEventListener("error", a);
      };
      t.addEventListener("canplay", i), t.addEventListener("error", a), t.readyState === 0 && t.load();
    });
  }
  /** Called inside the click: a muted play() lets iOS Safari start the sound later, when the needle drops. */
  unlock() {
    const t = this.a;
    this.live || !t.getAttribute("src") || (t.muted = !0, t.play().then(() => {
      this.live || t.pause(), t.muted = !1;
    }, () => {
      t.muted = !1;
    }));
  }
  async play(t) {
    const e = this.a;
    t != null && (e.currentTime = t), e.volume = this.gain, e.muted = !1, this.live = !0, await e.play();
  }
  async pause(t = !0) {
    const e = this.a;
    this.live = !1, t && !e.paused && await Kt(e, 0.15), e.pause(), e.volume = this.gain;
  }
  seek(t) {
    this.a.currentTime = t;
  }
  get time() {
    return this.a.currentTime || 0;
  }
  get duration() {
    return isFinite(this.a.duration) ? this.a.duration : 0;
  }
  destroy() {
    this.live = !1, this.a.pause(), this.a.removeAttribute("src"), this.a.load();
  }
}
const $t = (r) => r instanceof Uint8Array ? r : new Uint8Array(r), O = (r, t) => (r[t] & 127) << 21 | (r[t + 1] & 127) << 14 | (r[t + 2] & 127) << 7 | r[t + 3] & 127, ft = (r, t) => r[t] * 16777216 + (r[t + 1] << 16 | r[t + 2] << 8 | r[t + 3]);
function Et(r) {
  const t = $t(r);
  return t.length < 10 || t[0] !== 73 || t[1] !== 68 || t[2] !== 51 ? 0 : 10 + O(t, 6) + (t[5] & 16 ? 10 : 0);
}
function ut(r) {
  const t = new Uint8Array(r.length);
  let e = 0;
  for (let s = 0; s < r.length; s++)
    t[e++] = r[s], r[s] === 255 && r[s + 1] === 0 && s++;
  return t.subarray(0, e);
}
const R = (r, t) => {
  try {
    return new TextDecoder(r).decode(t);
  } catch {
    return "";
  }
};
function Qt(r, t) {
  return t === 1 ? r[0] === 254 && r[1] === 255 ? R("utf-16be", r.subarray(2)) : r[0] === 255 && r[1] === 254 ? R("utf-16le", r.subarray(2)) : R("utf-16le", r) : R(t === 2 ? "utf-16be" : t === 3 ? "utf-8" : "latin1", r);
}
const Jt = (r) => r.split("\0").map((t) => t.replace(/^﻿/, "").trim()).filter(Boolean).join(", ") || void 0, j = (r) => Jt(Qt(r.subarray(1), r[0]));
function Vt(r, t, e) {
  if (e === 1 || e === 2) {
    for (; t + 1 < r.length; t += 2) if (r[t] === 0 && r[t + 1] === 0) return t + 2;
    return r.length;
  }
  const s = r.indexOf(0, t);
  return s < 0 ? r.length : s + 1;
}
function _t(r, t) {
  const e = r[0];
  let s, i;
  if (t === 2)
    i = String.fromCharCode(r[1], r[2], r[3]).toUpperCase() === "PNG" ? "image/png" : "image/jpeg", s = 4;
  else {
    const n = r.indexOf(0, 1);
    if (n < 0) return;
    i = R("latin1", r.subarray(1, n)).trim().toLowerCase() || "image/jpeg", i.includes("/") || (i = "image/" + (i === "jpg" ? "jpeg" : i)), s = n + 1;
  }
  const a = r[s++];
  return s = Vt(r, s, e), s < r.length ? { mime: i, type: a, data: r.subarray(s) } : void 0;
}
function te(r) {
  const t = $t(r);
  if (!Et(t)) return null;
  const e = t[3], s = t[5];
  if (e < 2 || e > 4) return null;
  let i = t.subarray(10, Math.min(t.length, 10 + O(t, 6)));
  s & 128 && e < 4 && (i = ut(i));
  let a = s & 64 && e > 2 ? e === 4 ? O(i, 0) : ft(i, 0) + 4 : 0;
  const n = { version: e }, o = e === 2 ? 3 : 4, l = e === 2 ? 6 : 10;
  for (; a + l <= i.length; ) {
    const u = String.fromCharCode(...i.subarray(a, a + o));
    if (!/^[A-Z0-9]+$/.test(u)) break;
    const c = e === 2 ? i[a + 3] << 16 | i[a + 4] << 8 | i[a + 5] : e === 4 ? O(i, a + 4) : ft(i, a + 4), m = e === 2 ? 0 : i[a + 9];
    let f = i.subarray(a + l, a + l + c);
    if (a += l + c, !(e === 3 && m & 192)) {
      if (e === 4) {
        if (m & 12) continue;
        m & 64 && (f = f.subarray(1)), m & 1 && (f = f.subarray(4)), m & 2 && (f = ut(f));
      }
      if (f.length)
        switch (u) {
          case "TIT2":
          case "TT2":
            n.title ?? (n.title = j(f));
            break;
          case "TPE1":
          case "TP1":
            n.artist ?? (n.artist = j(f));
            break;
          case "TALB":
          case "TAL":
            n.album ?? (n.album = j(f));
            break;
          case "APIC":
          case "PIC": {
            const y = _t(f, e);
            y && (!n.picture || y.type === 3 && n.picture.type !== 3) && (n.picture = y);
          }
        }
    }
  }
  return n;
}
const ee = 262144;
async function se(r, t) {
  try {
    const e = await fetch(r, { headers: { Range: `bytes=0-${ee - 1}` }, signal: t });
    if (!e.ok) return null;
    let s = new Uint8Array(await e.arrayBuffer());
    const i = Et(s);
    if (e.status === 206 && i > s.length && i < 16e6) {
      const a = await fetch(r, { headers: { Range: `bytes=${s.length}-${i - 1}` }, signal: t });
      if (a.status === 206) {
        const n = new Uint8Array(await a.arrayBuffer()), o = new Uint8Array(s.length + n.length);
        o.set(s), o.set(n, s.length), s = o;
      }
    }
    return te(s);
  } catch (e) {
    if (e?.name === "AbortError") throw e;
    return null;
  }
}
async function dt(r, t, e) {
  const i = ((await (await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(r)}&media=music&entity=song&limit=${e ? 10 : 1}`, { signal: t })).json())?.results || []).filter((o) => o?.previewUrl), a = (o) => String(o || "").toLowerCase().replace(/\s+[-–]\s+.*$/, "").replace(/\s*[([].*$/, "").trim(), n = e ? i.find((o) => a(o.trackName) === a(e)) : i[0];
  return n ? ie(n) : null;
}
function ie(r) {
  const t = String(r.trackViewUrl || "").replace(/[?&]uo=\d+/, "") || void 0;
  return {
    kind: "audio",
    title: r.trackName,
    artist: r.artistName,
    album: r.collectionName,
    cover: String(r.artworkUrl100 || "").replace(/\/\d+x\d+bb\./, "/600x600bb.") || void 0,
    src: r.previewUrl,
    url: t
  };
}
function ae(r) {
  const t = /(track|episode|album|playlist|show)[/:]([A-Za-z0-9]{22})/.exec(r || "");
  return t ? `spotify:${t[1]}:${t[2]}` : null;
}
async function re(r) {
  const [, t, e] = r.split(":");
  try {
    const s = await (await fetch(`https://open.spotify.com/oembed?url=https://open.spotify.com/${t}/${e}`)).json();
    return { title: s.title, cover: s.thumbnail_url, url: `https://open.spotify.com/${t}/${e}` };
  } catch {
    return {};
  }
}
const ne = import.meta.url, pt = new URL(".", ne).href, oe = typeof HTMLElement < "u" ? HTMLElement : class {
}, D = /* @__PURE__ */ new Map(), he = ["rise", "stagger", "bloom", "spring", "mask"], le = ["instant", "roll", "blur", "drop", "flip"], ce = ["classic", "tap", "tick", "force", "pop", "key", "off"], mt = { rest: { angle: 0, lift: 0, liftMm: 1.82 }, ready: { angle: 30.02, lift: 1, liftMm: 10 }, playStart: { angle: 30.02, lift: 0, liftMm: 0.2 }, runout: { angle: 51.73, lift: 0, liftMm: 0.2 } }, gt = { rest: 1.82, play: 0.2, cue: 10, hover: 18, pause: 6, swing: [6, 10, 18] }, yt = 200, bt = ["src", "cover", "title", "artist", "album", "track", "spotify", "playlist"], wt = ["hint-motion", "time-digits", "play-icon", "copy"], T = () => performance.now() / 1e3, G = (r, t, e) => r === "current" ? t[0] : r && t.includes(r) ? r : e, Mt = (r) => r, fe = Mt, ue = (r) => r * r * (3 - 2 * r), de = typeof window < "u" && !!window.CSS?.supports?.("mix-blend-mode", "plus-lighter"), Z = class Z extends oe {
  constructor() {
    super(), this.man = null, this.manBase = "", this.recEl = null, this.sheenEl = null, this.labels = [], this.cols = [], this.armQ = [], this.armLoading = !1, this.shown = /* @__PURE__ */ new Set(), this.Lm = [1, 0, 0, 1], this.Li = [1, 0, 0, 1], this.k = 1, this.u = 200 / 686, this.dk = 1, this.st = "idle", this.ctx = { hovered: !1, hasNext: !1 }, this.focused = !1, this.armA = 0, this.armZ = gt.rest, this.theta = 0, this.omega = 0, this.recP = 0, this.recA = 0, this.tweens = [], this.seq = 0, this.raf = 0, this.tPrev = 0, this.sfx = new Xt(pt + "sfx/"), this.audio = null, this.missing = !1, this.player = null, this.items = [], this.list = null, this.index = 0, this.itemKey = "", this.metas = /* @__PURE__ */ new Map(), this.meta = null, this.tTU = 0, this.hints = null, this.tNote = -9, this.resuming = !1, this.reduced = !1, this.mq = null, this.dirty = /* @__PURE__ */ new Set(), this.queued = !1, this.frame = (s) => {
      this.raf = 0;
      const i = s / 1e3, a = this.tPrev ? Math.min(0.1, i - this.tPrev) : 0;
      this.tPrev = i;
      for (const o of [...this.tweens]) {
        const l = o.d > 0 ? L((i - o.t0) / o.d) : 1;
        o.f(o.e(l)), l >= 1 && (this.tweens.splice(this.tweens.indexOf(o), 1), o.res(!0));
      }
      if (this.reduced || (this.theta = (this.theta + this.omega * a) % 360), this.st === "playing" && !this.resuming && this.player) {
        const o = this.poses(), l = this.dur();
        l > 0 && (this.armA = C(o.playStart.angle, o.runout.angle, L(this.player.time / l)));
      }
      this.draw();
      const n = this.hints ? this.hints.update(i, this.hintIn(i)) : !1;
      this.tick(i), this.tweens.length || this.omega > 0.01 || this.st === "playing" || n ? this.kick() : this.tPrev = 0;
    }, this.root = this.attachShadow({ mode: "open" }), this.root.innerHTML = `<style>${Pt}${qt}</style><style></style><div class="w" title=""><div class="st"></div><button class="hit" type="button" part="button" aria-label="Play"></button><div class="hl"></div><div class="sr" aria-live="polite"></div></div>`;
    const t = (s) => this.root.querySelector(s);
    this.dyn = this.root.querySelectorAll("style")[1], this.stage = t(".st"), this.hl = t(".hl"), this.hit = t(".hit"), this.sr = t(".sr");
    const e = this.hit;
    e.addEventListener("pointerenter", () => {
      this.warm(), this.fire("ENTER");
    }), e.addEventListener("pointerleave", () => this.fire("LEAVE")), e.addEventListener("click", () => this.userToggle()), e.addEventListener("keydown", (s) => {
      s.key === "Escape" && ["loading", "playing", "paused"].includes(this.st) && (s.preventDefault(), this.stop());
    }), e.addEventListener("focus", () => {
      this.focused = !0, this.warm(), this.kick();
    }), e.addEventListener("blur", () => {
      this.focused = !1, this.kick();
    });
  }
  // ——— public API ———
  get state() {
    return this.st;
  }
  /** The resolved track: title, artist, album, cover, src (or spotify), url. */
  get nowPlaying() {
    return this.meta;
  }
  get currentTime() {
    return this.player?.time ?? 0;
  }
  set currentTime(t) {
    this.player?.seek(Math.max(0, t)), this.kick();
  }
  get duration() {
    return this.dur();
  }
  get trackIndex() {
    return this.index;
  }
  get playlist() {
    return this.items;
  }
  set playlist(t) {
    try {
      this.list = typeof t == "string" ? JSON.parse(t) : t;
    } catch (e) {
      this.list = null, this.err(e);
    }
    this.refreshTracks();
  }
  play() {
    this.st === "paused" ? this.resume() : (this.st === "idle" || this.st === "hover") && this.fire("TOGGLE");
  }
  pause() {
    this.st === "playing" && this.fire("PAUSE");
  }
  toggle() {
    this.st === "paused" ? this.resume() : this.st === "playing" ? this.fire("PAUSE") : this.fire("TOGGLE");
  }
  stop() {
    ["loading", "playing", "paused"].includes(this.st) && this.fire("STOP");
  }
  next() {
    this.st === "playing" || this.st === "paused" ? this.hasNext() && this.fire("NEXT") : (this.st === "idle" || this.st === "hover") && this.items.length > 1 && (this.index = (this.index + 1) % this.items.length, this.trackChanged());
  }
  // ——— lifecycle ———
  connectedCallback() {
    !this.mq && typeof matchMedia < "u" && (this.mq = matchMedia("(prefers-reduced-motion: reduce)"), this.reduced = this.mq.matches, this.mq.addEventListener?.("change", () => {
      this.reduced = !!this.mq?.matches, this.rebuildHints();
    }));
    for (const t of ["size", "hint-motion", "sound", "finish", "src"]) this.dirty.add(t);
    this.flush();
  }
  disconnectedCallback() {
    cancelAnimationFrame(this.raf), this.raf = 0, this.seq++, this.player?.pause(!1), this.tweens.forEach((t) => t.res(!1)), this.tweens = [], this.st !== "idle" && (this.st = "idle", this.ctx = { hovered: !1, hasNext: !1 }), this.armA = this.omega = this.recA = this.recP = 0, this.armZ = this.lv().rest, this.resuming = !1;
  }
  attributeChangedCallback(t, e, s) {
    e !== s && (this.dirty.add(t), this.queued || (this.queued = !0, queueMicrotask(() => {
      this.queued = !1, this.flush();
    })));
  }
  flush() {
    if (!this.isConnected) return;
    const t = this.dirty, e = (s) => s.some((i) => t.has(i));
    e(["finish", "assets"]) && this.loadDeck(), e(["size", "offset", "corner"]) && this.layout(), e(wt) && this.rebuildHints(), e(["volume"]) && this.audio?.setGain(this.vol()), e(["sound", "click-sound"]) && (this.sfx.on = !/^(off|false|0|no)$/i.test(this.getAttribute("sound") || "")), e(bt) && (t.has("playlist") ? this.playlist = this.getAttribute("playlist") : this.refreshTracks()), t.clear(), this.aria(), this.kick();
  }
  // ——— deck: assets and layout ———
  assetBase() {
    const t = this.getAttribute("assets");
    return t ? new URL(t.endsWith("/") ? t : t + "/", document.baseURI).href : `${pt}assets/${(this.getAttribute("finish") || "graphite").replace(/[^\w-]/g, "")}/`;
  }
  async loadDeck() {
    const t = this.assetBase();
    if (t === this.manBase) return;
    this.manBase = t;
    let e = D.get(t);
    e || (e = fetch(t + "manifest.json").then((s) => {
      if (!s.ok) throw new Error(`vinyl-deck: no deck at ${t}`);
      return s.json();
    }), D.set(t, e));
    try {
      const s = await e;
      t === this.manBase && this.build(s, t);
    } catch (s) {
      D.delete(t), this.err(s);
    }
  }
  build(t, e) {
    const s = this.stage, i = t.record.size, a = t.record.labelRadius, n = (g, h = "", x = !1) => {
      const w = new Image(), E = e + g.file;
      return w.alt = "", w.draggable = !1, x || (w.src = E, w.srcset = `${E} 1x, ${E.replace(/\.webp$/, "@2x.webp")} 2x`), h && (w.className = h), Object.assign(w.style, { left: (g.x ?? 0) + "px", top: (g.y ?? 0) + "px", width: (g.w ?? t.stage.w) + "px", height: (g.h ?? t.stage.h) + "px" }), w;
    };
    s.replaceChildren();
    const o = document.createElement("div");
    o.className = "rec", o.style.width = o.style.height = i + "px";
    const l = (g) => {
      const h = document.createElement("div");
      return h.className = g ? "lb gh" : "lb", Object.assign(h.style, { left: i / 2 * (1 - a) + "px", top: i / 2 * (1 - a) + "px", width: i * a + "px", height: i * a + "px" }), h;
    };
    this.labels = [l(!1), l(!0), l(!0)], this.cols = [], this.armQ = [], this.shown.clear();
    for (const g of t.order)
      if (g === "deck") {
        const h = document.createElement("div"), x = t.stage.w, w = t.stage.h;
        h.className = "fl", Object.assign(h.style, { left: x * 0.1 + "px", top: w * 0.5 + "px", width: x * 0.82 + "px", height: w * 0.46 + "px", filter: `blur(${(x * 0.044).toFixed(1)}px)` }), s.append(h, n(t.deck));
      } else if (g === "record")
        o.append(n({ ...t.record, x: 0, y: 0, w: i, h: i })), o.isConnected || s.append(o);
      else if (g === "label")
        o.append(...this.labels), o.isConnected || s.append(o);
      else if (g === "sheen" && t.sheen) s.append(this.sheenEl = n(t.sheen, "sh"));
      else if (g === "spindle" && t.spindle) s.append(n(t.spindle));
      else if (g === "arm") {
        const h = document.createElement("div");
        h.className = "arm";
        const x = [...t.arm.frames].sort((p, v) => p.angle - v.angle || p.liftMm - v.liftMm), w = { ...mt, ...t.arm.poses };
        for (const p of x) {
          const v = this.cols[this.cols.length - 1];
          v && Math.abs(v.angle - p.angle) < 5e-3 ? v.fs.push(p) : this.cols.push({ angle: p.angle, fs: [p] });
          const b = Math.abs(p.angle - w.rest.angle) < 5e-3 || Math.abs(p.angle - w.ready.angle) < 5e-3;
          p.img = n(p, "", !b), p.src = e + p.file, p.img.onload = () => this.kick(), h.append(p.img), b || this.armQ.push(p);
        }
        s.append(h), (window.requestIdleCallback || ((p) => setTimeout(p, 1500)))(() => this.loadArm(), { timeout: 3e3 });
      }
    this.recEl = o;
    const [u, c, m, f] = t.platter.matrix, y = u * f - c * m;
    this.Lm = [u, m, c, f], this.Li = [f / y, -m / y, -c / y, u / y], this.man = t, this.cover(), this.layout(), this.kick();
  }
  layout() {
    const t = this.man?.stage.w ?? 343, e = this.man?.stage.h ?? 223, s = parseFloat(this.getAttribute("size") || "") > 0 ? parseFloat(this.getAttribute("size")) : 200, i = this.k = s / t, a = e * i;
    this.u = Math.max(s, 180) / 686, this.dk = s / 686 / this.u;
    const [n, o] = Nt(this.getAttribute("offset"));
    this.dyn.textContent = `:host{--w:${s}px;--h:${a}px;--ox:${n};--oy:${o}}`, Object.assign(this.stage.style, { width: t + "px", height: e + "px", transform: `scale(${i})` }), this.hl.style.transform = `scale(${this.u})`, this.kick();
  }
  poses() {
    return { ...mt, ...this.man?.arm.poses || {} };
  }
  lv() {
    return { ...gt, ...this.man?.arm.levels || {} };
  }
  /** Load the arm sprites held back at build (the fine lift levels and the play columns); until they arrive the arm blends the nearest loaded ones. */
  loadArm() {
    if (this.armLoading) return;
    this.armLoading = !0;
    const t = window.requestIdleCallback || ((s) => setTimeout(s, 16)), e = () => {
      for (const s of this.armQ.splice(0, 12)) {
        const i = s.img;
        i.src = s.src, i.srcset = `${s.src} 1x, ${s.src.replace(/\.webp$/, "@2x.webp")} 2x`;
      }
      this.armQ.length ? t(e, { timeout: 250 }) : this.armLoading = !1;
    };
    e();
  }
  // ——— render loop ———
  kick() {
    !this.raf && this.isConnected && (this.raf = requestAnimationFrame(this.frame));
  }
  /** A tween on channel ch (a new one replaces it). start: when it begins on the frame clock (s, performance.now()), so the scene's overlapping beats keep their exact offsets. */
  tw(t, e, s, i = q, a = !1, n = T()) {
    return this.tweens = this.tweens.filter((o) => o.ch === t ? (o.res(!1), !1) : !0), this.reduced && !a && (e = 0, n = T()), new Promise((o) => {
      this.tweens.push({ ch: t, t0: n, d: e, f: s, e: i, res: o }), this.kick();
    });
  }
  /** The two items either side of v by key (among those ok accepts) and the fraction between them; clamped at the ends. */
  bracket(t, e, s, i) {
    let a = null, n = null;
    for (const u of t)
      if (i(u))
        if (s(u) <= e) a = u;
        else {
          n = u;
          break;
        }
    if (!a || !n) return a || n ? [a || n, a || n, 0] : null;
    const o = s(a), l = s(n);
    return [a, n, l > o ? (e - o) / (l - o) : 0];
  }
  /** Tween the tip height (mm) to `to`: eased in height, which is eased in the arm's pitch (the scene's anim.py eases the pitch). */
  liftTw(t, e, s = T(), i = q) {
    const a = this.armZ;
    return this.tw("lift", e, (n) => this.armZ = n >= 1 ? t : C(a, t, n), i, !1, s);
  }
  draw() {
    const t = this.man, e = this.recEl;
    if (!t || !e) return;
    const s = t.record.size, [i, a, n, o, l, u] = t.platter.matrix, c = t.platter.zPerMm, m = (1 - this.recP) * 6;
    e.style.visibility = this.recA > 1e-3 ? "visible" : "hidden", e.style.opacity = String(this.recA), e.style.transform = `translate(${c[0] * m}px,${c[1] * m}px) matrix(${i},${a},${n},${o},${l},${u}) rotate(${this.theta}deg) scale(${2 / s}) translate(${-s / 2}px,${-s / 2}px)`, this.sheenEl && (this.sheenEl.style.opacity = String(this.recA));
    const f = this.reduced ? 0 : Math.min(9, this.omega * 0.03), y = L(f / 2.5) * 0.42;
    if (this.labels.slice(1).forEach((d, k) => {
      d.style.opacity = String(y), d.style.transform = `rotate(${(k ? 1 : -1) * f * 0.5}deg)`;
    }), !this.cols.length) return;
    const g = this.armA, h = this.armZ, [x, w] = t.arm.pivot, E = (d) => !!d.img && d.img.complete && d.img.naturalWidth > 0, p = /* @__PURE__ */ new Set(), v = (d, k) => {
      const M = d.img;
      if (k <= 1e-3) return;
      const B = (g - d.angle) * Math.PI / 180, I = Math.cos(B), U = Math.sin(B), [X, K, W, Q] = this.Lm, [J, V, _, tt] = this.Li, et = X * I + K * U, st = -X * U + K * I, it = W * I + Q * U, at = -W * U + Q * I, At = et * J + st * _, St = et * V + st * tt, Tt = it * J + at * _, Lt = it * V + at * tt, rt = Math.max(-1.2, Math.min(1.2, h - d.liftMm));
      M.style.transformOrigin = `${x - d.x}px ${w - d.y}px`, M.style.transform = `translate(${c[0] * rt}px,${c[1] * rt}px) matrix(${At},${Tt},${St},${Lt},0,0)`, M.style.opacity = String(k), p.add(M);
    }, b = /* @__PURE__ */ new Map(), A = (d, k) => {
      k > 2e-3 && b.set(d, (b.get(d) || 0) + k);
    }, S = this.bracket(this.cols, g, (d) => d.angle, (d) => d.fs.some(E));
    if (S) for (const [d, k] of [[S[0], 1 - S[2]], [S[1], S[2]]]) {
      const M = this.bracket(d.fs, h, (B) => B.liftMm, E);
      M && (A(M[0], k * (1 - M[2])), A(M[1], k * M[2]));
    }
    if (!de && b.size > 1) {
      const d = [...b].sort((k, M) => M[1] - k[1])[0][0];
      b.clear(), b.set(d, 1);
    }
    for (const [d, k] of b) v(d, Math.min(1, k));
    for (const d of this.shown) p.has(d) || (d.style.opacity = "0");
    this.shown = p;
  }
  // ——— states ———
  hasNext() {
    return this.index < this.items.length - 1;
  }
  fire(t) {
    const e = this.st, s = this.ctx.reason, i = this.hasNext(), a = Yt(e, t, { ...this.ctx, hasNext: i });
    this.ctx = a.ctx, this.kick(), a.changed && (this.st = a.state, t === "RETURNED" && (a.state === "loading" ? (this.index++, this.trackChanged()) : s === "end" && this.items.length > 1 && (this.index = 0, this.trackChanged())), this.emit("statechange", { state: a.state, prev: e }), this.enter(a.state, e), this.aria());
  }
  enter(t, e) {
    const s = this.meta?.title || "track";
    if (t === "hover" || t === "idle")
      this.settle(), (e === "paused" || e === "playing") && this.session("none");
    else if (t === "loading") this.startPlay();
    else if (t === "playing")
      this.tNote = T(), this.emit("play", { track: this.meta }), this.session("playing"), this.say(`Playing ${s}`);
    else if (t === "paused")
      this.pauseSeq(), this.emit("pause", { track: this.meta, currentTime: this.currentTime }), this.session("paused"), this.say("Paused");
    else if (t === "ended") {
      const i = this.ctx.reason || "end";
      this.endSeq(i), i === "end" && (this.emit("ended", { track: this.meta }), this.say("Ended")), this.session("none");
    }
  }
  /**
   * The Quiet scene's arm path (vinyl-graphite, r4/anim.py in the render project), on one clock: lift 0.42 s → the swing starts 0.32 s in (0.9 s for the 30° to the
   * lead-in, 1.2 s for longer arcs) → the lower starts 0.04 s before the swing ends (0.42 s); ease-in-out throughout. Heights are tip mm above the record:
   * the arm swings at `peak` (18 = the scene's hover, 10 = cue, 6 = pause) or higher if it already is; mid-swing (between the rest and the lead-in,
   * where the grid has only the swing heights) it keeps the swing height it is at.
   */
  async armTo(t, e, s) {
    const i = this.seq, a = T(), n = this.armA, o = this.armZ, l = Math.abs(t - n), u = this.poses();
    if (l <= 0.05) return Math.abs(e - o) <= 0.01 || await this.liftTw(e, 0.42, a) && i === this.seq;
    const c = [...this.lv().swing].sort((v, b) => v - b), f = n > u.rest.angle + 0.05 && n < u.ready.angle - 0.05 ? c.reduce((v, b) => Math.abs(b - o) < Math.abs(v - o) ? b : v) : c.find((v) => v >= Math.max(s, o) - 0.01) ?? c[c.length - 1], y = Math.abs(f - o) > 0.01, g = y ? 0.32 : 0, h = g + (l > 32 ? 1.2 : 0.9);
    y && f > o && this.snd("arm", 0.8);
    const x = this.tw("arm", h - g, (v) => this.armA = C(n, t, v), q, !1, a + g);
    if (y && (!await this.liftTw(f, 0.42, a) || i !== this.seq)) return !1;
    const w = Math.abs(e - f) > 0.01 ? this.liftTw(e, 0.42, a + h - 0.04) : Promise.resolve(!0), [E, p] = await Promise.all([x, w]);
    return E && p && i === this.seq;
  }
  coast(t = 2) {
    const e = this.omega;
    return this.tw("spin", t, (s) => this.omega = e * (1 - s) * (1 - s), Mt);
  }
  async settle() {
    const t = ++this.seq, e = this.poses(), s = this.lv();
    if (this.resuming = !1, this.recA > 0) {
      if (this.player?.pause(!0), this.coast(), !await this.armTo(e.rest.angle, s.rest, this.armA > e.ready.angle + 0.05 ? s.pause : s.cue) || t !== this.seq || !await this.tw("rec", 0.5, (i) => this.recA = 1 - i, q, !0) || t !== this.seq) return;
      this.recP = 0;
    }
    this.st === "hover" ? await this.armTo(e.ready.angle, s.cue, s.hover) : this.st === "idle" && await this.armTo(e.rest.angle, s.rest, s.cue);
  }
  /**
   * The scene's click beat (t from the click): the record fades in 0.12–0.42 s and settles from 6 mm by 0.70 s, the platter spins up 0.60–1.60 s
   * (smoothstep to 33⅓), the needle drops from ready 0.95–1.65 s while it spins up; the sound starts as it lands.
   */
  async startPlay() {
    const t = ++this.seq, e = this.poses(), s = this.lv(), i = this.recA > 0.5, a = T();
    this.resuming = !1, this.loadArm(), i || (this.recP = 0, this.theta = Math.random() * 360, this.tw("rec", 0.7, (u) => {
      const c = u * 0.7;
      this.recA = N($(c, 0.12, 0.42)), this.recP = N($(c, 0.12, 0.7));
    }, fe, !0, a));
    const o = Math.abs(this.armA - e.playStart.angle) <= 0.05 && Math.abs(this.armZ - s.cue) <= 0.05 ? Promise.resolve(!0) : this.armTo(e.playStart.angle, s.cue, s.cue), l = this.omega;
    this.tw("spin", i ? 0.5 : 1, (u) => this.omega = C(l, yt, u), ue, !1, a + (i ? 0 : 0.6));
    try {
      await this.prepare();
    } catch (u) {
      t === this.seq && (this.err(u), this.fire("ERROR"));
      return;
    }
    if (!(!await o || t !== this.seq) && !(!await this.liftTw(s.play, 0.7, Math.max(T(), a + 0.95)) || t !== this.seq)) {
      this.snd("needle");
      try {
        await this.player.play(0);
      } catch (u) {
        t === this.seq && (this.err(u), this.fire("ERROR"));
        return;
      }
      if (t !== this.seq) {
        this.player?.pause(!1);
        return;
      }
      this.fire("LOADED");
    }
  }
  /** С2769: the needle lifts where it is, the label coasts to a stop (~2 s) with a fading blur; the hint freezes with ▶. */
  pauseSeq() {
    ++this.seq, this.resuming = !1, this.tNote = T(), this.player?.pause(!0), this.liftTw(this.lv().pause, 0.25, T(), N), this.coast(2);
  }
  /** С2770: spin back up, the needle drops into the same groove, the time continues. */
  async resume() {
    if (this.st !== "paused" || this.resuming) return;
    const t = ++this.seq;
    this.resuming = !0, this.tNote = T();
    const e = this.omega, s = T();
    if (this.tw("spin", 0.5, (i) => this.omega = C(e, yt, i), q, !1, s), !(!await this.liftTw(this.lv().play, 0.35, s + 0.15) || t !== this.seq)) {
      this.snd("needle", 0.7);
      try {
        await this.player.play();
      } catch (i) {
        this.resuming = !1, this.err(i);
        return;
      }
      t === this.seq && (this.resuming = !1, this.fire("RESUME"));
    }
  }
  async endSeq(t) {
    const e = ++this.seq, s = this.poses();
    if (this.resuming = !1, t === "end") {
      this.armA = s.runout.angle;
      const n = async (o) => {
        await ht(o), e === this.seq && this.snd("groove", 0.9);
      };
      if (n(0.2), n(2), await ht(2.6), e !== this.seq) return;
    } else if (await this.player?.pause(!0), e !== this.seq) return;
    const i = this.coast(2), a = this.armTo(s.rest.angle, this.lv().rest, this.lv().pause);
    await Promise.all([i, a]), e === this.seq && (!await this.tw("rec", 0.5, (n) => this.recA = 1 - n, q, !0) || e !== this.seq || (this.recP = 0, this.fire("RETURNED")));
  }
  // ——— input, sound, hints ———
  warm() {
    const t = navigator.userActivation;
    this.loadArm(), this.sfx.on && (!t || t.hasBeenActive) && this.sfx.wake() && (this.sfx.load(this.clickName() || "classic"), this.sfx.load("arm"));
  }
  clickName() {
    const t = G(this.getAttribute("click-sound"), ce, "classic");
    return t === "off" ? "" : t;
  }
  snd(t, e = 1) {
    t && this.sfx.play(t, e);
  }
  /** The volume attribute (0–100, default 100) as 0–1: it scales the music and the deck's own sounds. */
  vol() {
    const t = parseFloat(this.getAttribute("volume") ?? "");
    return isFinite(t) ? Math.min(100, Math.max(0, t)) / 100 : 0.15;
  }
  /** hint-gap (screen px, default 20: the ring's arrow to the deck's edge, at any size) → the shift from the built-in gap (40 px at size 260), in hint px. */
  gap() {
    const t = parseFloat(this.getAttribute("hint-gap") ?? "");
    return (isFinite(t) ? Math.min(200, Math.max(0, t)) : 20) / this.u - 40 * 686 / 260;
  }
  userToggle() {
    this.sfx.wake(!0), this.audio && this.meta?.kind === "audio" && this.audio.unlock(), this.snd(this.clickName()), this.toggle();
  }
  rebuildHints() {
    this.hints?.el.remove(), this.hints = null;
    const t = G(this.getAttribute("hint-motion"), he, "rise"), e = G(this.getAttribute("time-digits"), le, "blur");
    this.hints = new Ft(this.hl, t, e, this.reduced), this.kick();
  }
  hintIn(t) {
    const e = this.st, s = this.ctx.hovered, i = this.meta, a = this.getBoundingClientRect(), n = this.u, o = document.documentElement.clientWidth || innerWidth, l = /^top/.test(this.getAttribute("corner") || "") || a.top < 60, u = s || this.focused || e === "loading" || (e === "playing" || e === "paused") && t - this.tNote < 3, c = e === "playing" || e === "paused" || e === "ended", m = this.getAttribute("play-icon"), f = this.gap(), y = this.dk;
    return {
      want: u,
      b: e !== "idle" && e !== "hover",
      title: i?.title || "Untitled",
      artist: i?.artist || "",
      cover: i?.cover || "",
      pos: c && this.player ? this.player.time : 0,
      dur: this.dur(),
      paused: e === "paused" || this.resuming,
      anchor: l ? [308.9 * y, Math.max(446.3 * y + 23.7 + f, 446.3 * y)] : [308.9 * y, Math.min(-106.5 - f, -2.3)],
      vp: [(24 - a.left) / n, (o - 24 - a.left) / n],
      flip: l,
      copy: this.missing ? "track not found" : this.getAttribute("copy") || "click to play",
      icon: m != null && !/^(off|false|0|no)$/i.test(m),
      reduced: this.reduced
    };
  }
  tick(t) {
    if (this.st !== "playing" || t - this.tTU < 0.25) return;
    this.tTU = t;
    const e = this.currentTime;
    this.emit("timeupdate", { currentTime: e, duration: this.dur() });
  }
  dur() {
    return this.player?.duration || this.meta?.duration || 0;
  }
  aria() {
    const t = this.meta, e = [t?.title, t?.artist].filter(Boolean).join(" by ") || "track", s = this.st === "playing" ? "Pause" : this.st === "paused" ? "Resume" : this.st === "loading" ? "Loading" : "Play";
    this.hit.setAttribute("aria-label", `${s} ${e}`);
  }
  say(t) {
    this.sr.textContent = t;
  }
  emit(t, e) {
    this.dispatchEvent(new CustomEvent(t, { detail: e, bubbles: !0, composed: !0 }));
  }
  err(t) {
    this.emit("error", { error: t, message: String(t?.message || t) });
  }
  session(t) {
    const e = typeof navigator < "u" ? navigator.mediaSession : null, s = this.meta;
    if (!e) return;
    try {
      t === "playing" && typeof MediaMetadata < "u" && (e.metadata = new MediaMetadata({ title: s?.title || "", artist: s?.artist || "", album: s?.album || "", artwork: s?.cover ? [{ src: s.cover, sizes: "600x600" }] : [] })), e.playbackState = t;
    } catch {
    }
    if (t !== "playing") return;
    const i = (a, n) => {
      try {
        e.setActionHandler(a, n);
      } catch {
      }
    };
    i("play", () => this.play()), i("pause", () => this.pause()), i("stop", () => this.stop()), i("nexttrack", this.items.length > 1 ? () => this.next() : null), i("seekto", (a) => {
      a?.seekTime != null && (this.currentTime = a.seekTime);
    });
  }
  // ——— tracks ———
  refreshTracks() {
    const t = (i) => this.getAttribute(i) ?? void 0, e = { src: t("src"), cover: t("cover"), title: t("title"), artist: t("artist"), album: t("album"), track: t("track"), spotify: t("spotify") };
    this.items = this.list?.length ? this.list : e.src || e.track || e.spotify ? [e] : [], this.index >= this.items.length && (this.index = 0), JSON.stringify(this.items[this.index] || null) !== this.itemKey && (["loading", "playing", "paused"].includes(this.st) && this.fire("STOP"), this.trackChanged());
  }
  async trackChanged() {
    const t = this.items[this.index];
    if (this.itemKey = JSON.stringify(t || null), !t) {
      this.meta = null, this.missing = !1, this.cover();
      return;
    }
    const e = this.itemKey, s = this.index;
    let i = this.metas.get(e);
    i || (i = this.resolve(t), this.metas.set(e, i), i.catch(() => this.metas.delete(e)));
    try {
      const a = await i;
      if (e !== this.itemKey) return;
      this.meta = a, this.missing = !1, this.audioPl().src = a.src, this.cover(), this.aria(), this.kick(), this.emit("trackchange", { track: a, index: s });
    } catch (a) {
      e === this.itemKey && (this.meta = null, this.missing = !0, this.err(a), this.kick());
    }
  }
  async resolve(t) {
    const e = (i) => i ? new URL(i, document.baseURI).href : void 0;
    let s;
    if (t.spotify) {
      const i = ae(t.spotify), a = t.title || (i?.startsWith("spotify:track:") ? (await re(i)).title : ""), n = a ? await dt([t.artist, a].filter(Boolean).join(" "), void 0, a) : null;
      if (!n) throw new Error(`vinyl-deck: track not found for ${t.spotify}`);
      s = { ...n, spotify: i };
    } else if (t.src) {
      const i = e(t.src), a = await se(i);
      s = { kind: "audio", src: i, title: a?.title, artist: a?.artist, album: a?.album }, a?.picture && (s.cover = URL.createObjectURL(new Blob([a.picture.data], { type: a.picture.mime || "image/jpeg" })));
    } else if (t.track) {
      const i = await dt(t.track);
      if (!i) throw new Error(`vinyl-deck: no preview found for "${t.track}"`);
      s = i;
    } else throw new Error("vinyl-deck: set src, track or spotify");
    for (const i of ["title", "artist", "album"]) t[i] && (s[i] = t[i]);
    return t.cover && (s.cover = e(t.cover)), !s.title && s.src && (s.title = decodeURIComponent(s.src.split("/").pop().split("?")[0]).replace(/\.\w+$/, "")), s;
  }
  async prepare() {
    (!this.meta || JSON.stringify(this.items[this.index] || null) !== this.itemKey) && await this.trackChanged();
    const t = this.meta;
    if (!t) throw new Error("vinyl-deck: nothing to play");
    const e = this.audioPl();
    e.src = t.src, this.player = e, await e.ready();
  }
  audioPl() {
    return this.audio || (this.audio = new Wt(), this.audio.setGain(this.vol()), this.audio.onended = () => {
      this.st === "playing" && this.player === this.audio && this.fire("END");
    }), this.audio;
  }
  cover() {
    const t = this.meta?.cover;
    this.labels.forEach((e) => e.style.backgroundImage = t ? `url("${t.replace(/"/g, "%22")}")` : "");
  }
};
Z.observedAttributes = [...bt, ...wt, "click-sound", "sound", "volume", "hint-gap", "corner", "offset", "size", "finish", "assets"];
let Y = Z;
typeof customElements < "u" && !customElements.get("vinyl-deck") && customElements.define("vinyl-deck", Y);
export {
  Y as VinylDeck,
  Et as id3Size,
  te as parseID3,
  Yt as transition
};
//# sourceMappingURL=vinyl-deck.js.map
