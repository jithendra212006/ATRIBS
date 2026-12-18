"use client";

// CareersHero_02_circuit.jsx  - Idea 2: Live circuit board
// A circuit board draws itself on load. Red signals run along the traces and traces light up near
// your cursor. Scrolling zooms into the Atribs chip, and its pins turn into open roles.
// No dependencies, no images. Edit ROLES below. Add id="openings" to the section below for the CTA.

import { useEffect, useRef, useState } from "react";

const RED = "#e5272b";
const INK = "#121212";

// 4 per side, in order: top, right, bottom, left
const ROLES = [
  "Firmware",
  "Hardware",
  "Embedded",
  "Systems",
  "Frontend",
  "Backend",
  "Cloud",
  "DevOps",
  "Data",
  "AI and ML",
  "Security",
  "QA",
  "Design",
  "Product",
  "Support",
  "Operations",
];
const CAPS = [
  "",
  "Follow any trace and it leads to a team.",
  "Every pin is a role. Find yours.",
];

const CHIP = 110; // half size of the chip in world units
const PIN = 14;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function buildTraces() {
  const r = rng(7);
  const sides = [
    { n: [0, -1], t: [1, 0] },
    { n: [1, 0], t: [0, 1] },
    { n: [0, 1], t: [-1, 0] },
    { n: [-1, 0], t: [0, -1] },
  ];
  const out = [];
  sides.forEach((sd, si) => {
    for (let j = 0; j < 8; j++) {
      const o = -CHIP + (2 * CHIP * (j + 1)) / 9;
      const sgn = o < 0 ? -1 : 1;
      const at = (a, b) => ({
        x: sd.n[0] * a + sd.t[0] * b,
        y: sd.n[1] * a + sd.t[1] * b,
      });
      const L1 = 28 + r() * 24;
      const D = 36 + Math.abs(o) * 1.15 + r() * 24;
      const L2 = 130 + r() * 170;
      const k = Math.SQRT1_2;
      const pts = [
        at(CHIP, o),
        at(CHIP + PIN, o),
        at(CHIP + PIN + L1, o),
        at(CHIP + PIN + L1 + D * k, o + sgn * D * k),
        at(CHIP + PIN + L1 + D * k + L2, o + sgn * D * k),
      ];
      const cum = [0];
      for (let i = 1; i < pts.length; i++) {
        cum.push(
          cum[i - 1] +
            Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y),
        );
      }
      const len = cum[cum.length - 1];
      const samples = [];
      for (let d = 0; d <= len; d += 14) {
        let i = 1;
        while (i < cum.length - 1 && cum[i] < d) i++;
        const u = (d - cum[i - 1]) / (cum[i] - cum[i - 1]);
        samples.push([
          lerp(pts[i - 1].x, pts[i].x, u),
          lerp(pts[i - 1].y, pts[i].y, u),
        ]);
      }
      const labeled = j % 2 === 1;
      out.push({
        side: si,
        j,
        o,
        n: sd.n,
        t: sd.t,
        pts,
        cum,
        len,
        samples,
        glow: 0,
        delay: out.length * 0.03,
        role: labeled ? si * 4 + (j - 1) / 2 : -1,
        pulses: Array.from({ length: 1 + ((r() * 2) | 0) }, () => ({
          d: r() * len,
          v: 80 + r() * 90,
          dir: r() > 0.35 ? 1 : -1,
        })),
      });
    }
  });
  return out;
}

// stroke the part of a trace between distances a and b
function strokePart(ctx, tr, a, b) {
  const lo = clamp(Math.min(a, b), 0, tr.len);
  const hi = clamp(Math.max(a, b), 0, tr.len);
  if (hi - lo < 0.5) return;
  ctx.beginPath();
  let started = false;
  for (let i = 1; i < tr.pts.length; i++) {
    const c0 = tr.cum[i - 1];
    const c1 = tr.cum[i];
    if (c1 <= lo || c0 >= hi) continue;
    const t0 = Math.max(lo, c0);
    const t1 = Math.min(hi, c1);
    const p = tr.pts[i - 1];
    const q = tr.pts[i];
    const u0 = (t0 - c0) / (c1 - c0);
    const u1 = (t1 - c0) / (c1 - c0);
    if (!started) {
      ctx.moveTo(lerp(p.x, q.x, u0), lerp(p.y, q.y, u0));
      started = true;
    }
    ctx.lineTo(lerp(p.x, q.x, u1), lerp(p.y, q.y, u1));
  }
  ctx.stroke();
}

function createBoard(canvas, reduce) {
  const ctx = canvas.getContext("2d");
  const traces = buildTraces();
  const mouse = { x: -9999, y: -9999 };
  let w = 0;
  let h = 0;
  let dpr = 1;

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  };
  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  };
  const onLeave = () => ((mouse.x = -9999), (mouse.y = -9999));
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerleave", onLeave);
  resize();

  const draw = (p, time, dt) => {
    const m = Math.min(w, h);
    const s0 = m / 900;
    const s1 = (m * 0.48) / (CHIP * 2);
    const e = ease(clamp(p / 0.6));
    const s = lerp(s0, s1, e);
    const cx = w / 2;
    const cy = lerp(h * 0.64, h * 0.5, e);
    const px = (n) => n / s; // screen px -> world units

    ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * cx, dpr * cy);
    ctx.clearRect(-cx / s, -cy / s, w / s, h / s);
    ctx.lineCap = "butt";
    ctx.lineJoin = "round";

    // dot grid
    ctx.fillStyle = "rgba(229,39,43,.2)";
    const g = 40;
    const dot = px(1.8);
    for (let x = Math.ceil(-cx / s / g) * g; x < (w - cx) / s; x += g) {
      for (let y = Math.ceil(-cy / s / g) * g; y < (h - cy) / s; y += g) {
        ctx.fillRect(x - dot / 2, y - dot / 2, dot, dot);
      }
    }

    const mx = (mouse.x - cx) / s;
    const my = (mouse.y - cy) / s;
    const fade = clamp((p - 0.5) / 0.15);
    const baseA = 0.62 - 0.44 * fade;

    for (const tr of traces) {
      const rev = reduce ? 1 : ease(clamp((time - 0.2 - tr.delay) / 1.3));

      // cursor glow
      let near = 0;
      if (rev > 0.9) {
        const R = px(90);
        let md = 1e9;
        for (const [x, y] of tr.samples) {
          const d = Math.hypot(x - mx, y - my);
          if (d < md) md = d;
        }
        near = clamp(1 - md / R);
      }
      tr.glow += (near - tr.glow) * 0.14;

      // base trace
      ctx.strokeStyle = `rgba(18,18,18,${baseA})`;
      ctx.lineWidth = px(1.8);
      strokePart(ctx, tr, 0, tr.len * rev);

      if (tr.glow > 0.02) {
        ctx.strokeStyle = `rgba(229,39,43,${0.14 * tr.glow})`;
        ctx.lineWidth = px(9 + 8 * tr.glow);
        strokePart(ctx, tr, 0, tr.len);
        ctx.strokeStyle = `rgba(229,39,43,${0.9 * tr.glow})`;
        ctx.lineWidth = px(2.6);
        strokePart(ctx, tr, 0, tr.len);
      }

      // pad at the end
      if (rev > 0.98) {
        const q = tr.pts[tr.pts.length - 1];
        ctx.beginPath();
        ctx.arc(q.x, q.y, px(5), 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.lineWidth = px(1.8);
        ctx.strokeStyle = `rgba(18,18,18,${Math.min(0.8, baseA + 0.15)})`;
        ctx.stroke();
      }

      // signals
      if (rev > 0.98) {
        for (const pu of tr.pulses) {
          if (!reduce) {
            pu.d += pu.v * dt * (1 + 2.2 * tr.glow) * pu.dir;
            if (pu.dir > 0 && pu.d > tr.len + 70) pu.d = -70;
            if (pu.dir < 0 && pu.d < -70) pu.d = tr.len + 70;
          }
          ctx.lineWidth = px(3);
          for (let k = 0; k < 5; k++) {
            ctx.strokeStyle = `rgba(229,39,43,${0.95 * (1 - k / 5)})`;
            strokePart(
              ctx,
              tr,
              pu.d - pu.dir * 12 * (k + 1),
              pu.d - pu.dir * 12 * k,
            );
          }
        }
      }
    }

    // chip
    ctx.fillStyle = INK;
    traces.forEach((tr) => {
      const lit = tr.role >= 0 && p > 0.58 + tr.role * 0.012;
      ctx.strokeStyle = lit ? RED : INK;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(
        tr.n[0] * CHIP + tr.t[0] * tr.o,
        tr.n[1] * CHIP + tr.t[1] * tr.o,
      );
      ctx.lineTo(
        tr.n[0] * (CHIP + PIN) + tr.t[0] * tr.o,
        tr.n[1] * (CHIP + PIN) + tr.t[1] * tr.o,
      );
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.roundRect(-CHIP, -CHIP, CHIP * 2, CHIP * 2, 14);
    ctx.fillStyle = INK;
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.16)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-CHIP + 9, -CHIP + 9, CHIP * 2 - 18, CHIP * 2 - 18, 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(-58, -58, 116, 116, 8);
    ctx.fillStyle = RED;
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = '800 84px "Bricolage Grotesque", "Arial Black", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("A", 0, 5);
    ctx.beginPath();
    ctx.arc(-CHIP + 22, -CHIP + 22, 4, 0, Math.PI * 2);
    ctx.fill();

    // role labels
    const fs = px(Math.max(12, Math.min(16, w * 0.011)));
    ctx.font = `700 ${fs}px "Instrument Sans", system-ui, sans-serif`;
    ctx.textBaseline = "middle";
    for (const tr of traces) {
      if (tr.role < 0) continue;
      const a = clamp((p - 0.58 - tr.role * 0.012) / 0.08);
      if (a <= 0.01) continue;
      const gap = px(10);
      const ex = tr.n[0] * (CHIP + PIN) + tr.t[0] * tr.o + tr.n[0] * gap;
      const ey = tr.n[1] * (CHIP + PIN) + tr.t[1] * tr.o + tr.n[1] * gap;
      ctx.save();
      ctx.translate(ex, ey);
      if (tr.side === 0) ctx.rotate(-Math.PI / 2);
      if (tr.side === 2) ctx.rotate(Math.PI / 2);
      ctx.textAlign = tr.side === 3 ? "right" : "left";
      ctx.globalAlpha = a;
      ctx.lineWidth = px(6);
      ctx.strokeStyle = "#fff";
      ctx.strokeText(ROLES[tr.role], 0, 0);
      ctx.fillStyle = INK;
      ctx.fillText(ROLES[tr.role], 0, 0);
      ctx.restore();
    }
  };

  return {
    resize,
    draw,
    destroy() {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    },
  };
}

export default function CareersHero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const titleRef = useRef(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let board = null;
    let raf = 0;
    let visible = true;
    let cancelled = false;
    let target = reduce ? 1 : 0;
    let smooth = target;
    let current = -1;
    const t0 = performance.now();
    let last = t0;

    const read = () => {
      if (reduce) return;
      const r = section.getBoundingClientRect();
      target = clamp(-r.top / (r.height - window.innerHeight));
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || !board) return;
      smooth += (target - smooth) * 0.09;
      if (Math.abs(target - smooth) < 0.0005) smooth = target;
      board.draw(smooth, (now - t0) / 1000, dt);
      const f = 1 - clamp(smooth / 0.16);
      if (titleRef.current) {
        titleRef.current.style.opacity = f.toFixed(3);
        titleRef.current.style.transform = `translateY(${(-50 * (1 - f)).toFixed(1)}px)`;
      }
      const st = smooth < 0.3 ? 0 : smooth < 0.62 ? 1 : smooth < 0.82 ? 2 : 3;
      if (st !== current) {
        current = st;
        setStage(st);
      }
    };

    const start = async () => {
      try {
        await Promise.all([
          document.fonts.load('800 84px "Bricolage Grotesque"'),
          document.fonts.load('700 14px "Instrument Sans"'),
        ]);
      } catch (e) {}
      if (cancelled) return;
      board = createBoard(canvasRef.current, reduce);
      read();
      raf = requestAnimationFrame(loop);
    };
    start();

    const onResize = () => board?.resize();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", onResize);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(section);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", onResize);
      io.disconnect();
      board?.destroy();
    };
  }, []);

  const capIdx = stage === 0 ? 0 : stage === 1 ? 1 : 2;

  return (
    <section className="cb" ref={sectionRef} id="careers-hero">
      <style>{css}</style>
      <div className="cb-stage">
        <canvas className="cb-canvas" ref={canvasRef} aria-hidden="true" />

        <div className="cb-head" ref={titleRef}>
          <p className="cb-kicker">Careers at Atribs</p>
          <h1 className="cb-title">Build what comes next.</h1>
        </div>

        <p
          className={`cb-cap${CAPS[capIdx] ? " on" : ""}`}
          aria-live="polite"
          key={capIdx}
        >
          {CAPS[capIdx]}
        </p>
      </div>
    </section>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Instrument+Sans:wght@400;500;600;700&display=swap');

.cb{position:relative;height:400vh;background:#fff;font-family:'Instrument Sans',system-ui,sans-serif;color:${INK}}
.cb-stage{position:sticky;top:0;height:100vh;overflow:hidden;background:#fff}
.cb-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}

.cb-head{position:absolute;z-index:2;left:0;right:0;top:0;text-align:center;
  /* INCREASED TOP PADDING HERE to clear the navbar */
  padding:clamp(140px,16vh,180px) 20px clamp(60px,12vh,120px);
  background:linear-gradient(#fff 0%,rgba(255,255,255,.94) 55%,rgba(255,255,255,0) 100%);will-change:opacity,transform}
.cb-kicker{margin:0 0 clamp(10px,1.8vh,18px);font-size:clamp(14px,1.1vw,17px);font-weight:500;color:#555}
.cb-title{margin:0 auto;max-width:14ch;font-family:'Bricolage Grotesque',sans-serif;font-weight:800;
  font-size:clamp(46px,8.2vw,148px);line-height:.92;letter-spacing:-.045em;font-variation-settings:'opsz' 96;text-wrap:balance}

.cb-cap{position:absolute;z-index:2;left:50%;top:clamp(20px,3.6vh,36px);transform:translateX(-50%);margin:0;white-space:nowrap;
  background:#fff;border:2px solid ${INK};border-radius:999px;padding:10px 20px;font-size:clamp(14px,1.1vw,17px);font-weight:600;
  opacity:0;animation:cb-in .5s ease both}
.cb-cap.on{opacity:1}
@keyframes cb-in{from{opacity:0;transform:translate(-50%,8px)}to{opacity:1;transform:translateX(-50%)}}
@media (max-width:520px){.cb-cap{white-space:normal;width:calc(100% - 40px);text-align:center}}

.cb-cta{position:absolute;z-index:3;left:50%;bottom:clamp(20px,3.6vh,36px);transform:translate(-50%,16px);opacity:0;pointer-events:none;
  background:${RED};color:#fff;text-decoration:none;font-weight:600;font-size:clamp(15px,1.15vw,18px);
  padding:15px 32px;border-radius:999px;border:2px solid ${INK};box-shadow:4px 4px 0 ${INK};
  transition:opacity .5s ease,transform .5s ease,box-shadow .15s ease}
.cb-cta.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}
.cb-cta.on:hover{transform:translate(calc(-50% + 2px),2px);box-shadow:2px 2px 0 ${INK}}
.cb-cta:focus-visible{outline:3px solid ${INK};outline-offset:4px}

@media (prefers-reduced-motion:reduce){
  .cb-cap{animation:none}
  .cb-cta{transition:none}
}
`;
