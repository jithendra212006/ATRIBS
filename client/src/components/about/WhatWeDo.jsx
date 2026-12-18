"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/* ---------- Motifs: animated SVG, one per service ---------- */

const CyberMotif = () => (
  <svg viewBox="0 0 220 140" className="wwd-motif" fill="none">
    <defs>
      <clipPath id="wwd-shield-clip">
        <path d="M110 14 L158 32 V70 C158 98 137 118 110 128 C83 118 62 98 62 70 V32 Z" />
      </clipPath>
    </defs>
    <circle cx="110" cy="71" r="62" className="wwd-ring wwd-spin" />
    <path
      d="M110 14 L158 32 V70 C158 98 137 118 110 128 C83 118 62 98 62 70 V32 Z"
      className="wwd-shield"
    />
    <g clipPath="url(#wwd-shield-clip)">
      <rect x="62" y="14" width="96" height="16" className="wwd-scan" />
    </g>
    <path d="M92 70 L106 84 L130 56" className="wwd-check-stroke wwd-draw" />
  </svg>
);

const DataMotif = () => (
  <svg viewBox="0 0 220 140" className="wwd-motif" fill="none">
    {[30, 62, 94].map((y) => (
      <line key={y} x1="16" y1={y} x2="204" y2={y} className="wwd-grid-line" />
    ))}
    <path
      d="M16 108 C44 100 56 70 84 76 C112 82 124 44 152 50 C178 55 190 28 204 22 L204 120 L16 120 Z"
      className="wwd-area"
    />
    <path
      id="wwd-data-line"
      d="M16 108 C44 100 56 70 84 76 C112 82 124 44 152 50 C178 55 190 28 204 22"
      className="wwd-line wwd-draw-line"
    />
    <circle r="6" className="wwd-dot">
      <animateMotion
        dur="4s"
        repeatCount="indefinite"
        path="M16 108 C44 100 56 70 84 76 C112 82 124 44 152 50 C178 55 190 28 204 22"
      />
    </circle>
  </svg>
);

const AiMotif = () => (
  <svg viewBox="0 0 220 140" className="wwd-motif" fill="none">
    <g className="wwd-orbit">
      <circle cx="110" cy="70" r="48" className="wwd-ring" />
      <circle cx="110" cy="22" r="8" className="wwd-node" />
      <circle cx="68" cy="94" r="8" className="wwd-node wwd-node-dim" />
      <circle cx="152" cy="94" r="8" className="wwd-node wwd-node-dim" />
    </g>
    <circle cx="110" cy="70" r="26" className="wwd-core" />
    <text x="110" y="76" textAnchor="middle" className="wwd-core-text">
      ML
    </text>
  </svg>
);

const DigitalMotif = () => (
  <svg viewBox="0 0 220 140" className="wwd-motif" fill="none">
    <line x1="58" y1="70" x2="84" y2="70" className="wwd-flow" />
    <line x1="136" y1="70" x2="162" y2="70" className="wwd-flow" />
    <rect x="14" y="50" width="44" height="40" rx="10" className="wwd-box" />
    <rect
      x="84"
      y="50"
      width="52"
      height="40"
      rx="10"
      className="wwd-box wwd-box-solid"
    />
    <rect x="162" y="50" width="44" height="40" rx="10" className="wwd-box" />
    <rect x="24" y="64" width="24" height="5" rx="2.5" className="wwd-bit" />
    <rect
      x="24"
      y="74"
      width="14"
      height="5"
      rx="2.5"
      className="wwd-bit wwd-dim"
    />
    <rect
      x="96"
      y="64"
      width="28"
      height="5"
      rx="2.5"
      className="wwd-bit-white"
    />
    <rect
      x="96"
      y="74"
      width="18"
      height="5"
      rx="2.5"
      className="wwd-bit-white wwd-dim"
    />
    <rect x="172" y="64" width="24" height="5" rx="2.5" className="wwd-bit" />
    <rect
      x="172"
      y="74"
      width="14"
      height="5"
      rx="2.5"
      className="wwd-bit wwd-dim"
    />
    <circle r="4" className="wwd-dot">
      <animateMotion dur="3s" repeatCount="indefinite" path="M58 70 H162" />
    </circle>
  </svg>
);

const TestMotif = () => (
  <svg viewBox="0 0 220 140" className="wwd-motif" fill="none">
    {[14, 54, 94].map((y, i) => (
      <g key={y}>
        <rect
          x="20"
          y={y}
          width="180"
          height="32"
          rx="10"
          className="wwd-row"
        />
        <circle cx="42" cy={y + 16} r="9" className="wwd-tick-bg" />
        <path
          d={`M37 ${y + 16} L41 ${y + 20} L48 ${y + 12}`}
          className={`wwd-tick wwd-tick-${i}`}
        />
        <rect
          x="64"
          y={y + 10}
          width={96 - i * 18}
          height="5"
          rx="2.5"
          className="wwd-bit"
        />
        <rect
          x="64"
          y={y + 19}
          width={60 - i * 8}
          height="4"
          rx="2"
          className="wwd-bit wwd-dim"
        />
      </g>
    ))}
  </svg>
);

const TalentMotif = () => (
  <svg viewBox="0 0 220 140" className="wwd-motif" fill="none">
    <rect
      x="44"
      y="18"
      width="132"
      height="86"
      rx="14"
      className="wwd-row wwd-back1"
    />
    <rect
      x="34"
      y="30"
      width="152"
      height="86"
      rx="14"
      className="wwd-row wwd-back2"
    />
    <g className="wwd-front">
      <rect
        x="24"
        y="42"
        width="172"
        height="80"
        rx="16"
        className="wwd-card-front"
      />
      <circle cx="58" cy="76" r="16" className="wwd-avatar" />
      <circle cx="58" cy="71" r="5" className="wwd-avatar-face" />
      <path d="M48 87 C50 80 66 80 68 87" className="wwd-avatar-face-stroke" />
      <rect x="84" y="64" width="62" height="6" rx="3" className="wwd-bit" />
      <rect
        x="84"
        y="76"
        width="42"
        height="5"
        rx="2.5"
        className="wwd-bit wwd-dim"
      />
      <g className="wwd-badge">
        <rect
          x="136"
          y="92"
          width="48"
          height="20"
          rx="10"
          className="wwd-pill"
        />
        <text x="160" y="106" textAnchor="middle" className="wwd-pill-text">
          Hired
        </text>
      </g>
    </g>
  </svg>
);

/* ---------- Data (from ATRIBS Metscon Group's services) ---------- */

const SERVICES = [
  {
    title: "Information & Cyber Security",
    desc: "Protecting your systems, data and compliance posture.",
    items: ["Information Security", "Cyber Security", "Compliance"],
    Motif: CyberMotif,
    span: "wwd-s5",
    tint: "#fdeaea",
  },
  {
    title: "Data Analytics",
    desc: "Platforms, dashboards and BI that turn raw data into decisions.",
    items: [
      "Data Strategy",
      "Data Migration",
      "Data Platforms",
      "BI Consulting",
      "Data Lakes",
    ],
    Motif: DataMotif,
    span: "wwd-s4",
    tint: "#fff0e8",
  },
  {
    title: "AI/ML Operations",
    desc: "From data engineering to deployed, production models.",
    items: [
      "Data Engineering",
      "MLOps",
      "Predictive Analytics",
      "Generative AI",
    ],
    Motif: AiMotif,
    span: "wwd-s3",
    tint: "#fde7ea",
  },
  {
    title: "Digital & Automation",
    desc: "Web, apps and chatbots that modernise how teams work.",
    items: [
      "Digital Transformation",
      "Web & App Development",
      "Intelligent Chatbots",
    ],
    Motif: DigitalMotif,
    span: "wwd-s3",
    tint: "#fff3ec",
  },
  {
    title: "Testing Services",
    desc: "Reliable releases through manual, automated and API testing.",
    items: [
      "Functional",
      "Regression",
      "API",
      "Automation",
      "Mobile App",
      "Testing CoE",
    ],
    Motif: TestMotif,
    span: "wwd-s4",
    tint: "#fdecec",
  },
  {
    title: "Strategic Resourcing",
    desc: "Flexible staffing and placement, including Employer of Record in the UAE.",
    items: ["Outsourced Staffing", "Full-Time Placement", "Employer of Record"],
    Motif: TalentMotif,
    span: "wwd-s5",
    tint: "#fbe9ed",
  },
];

/* ---------- Component ---------- */

export default function WhatWeDo() {
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="wwd-section">
      <style>{css}</style>

      <div className="wwd-head">
        <span className="wwd-eyebrow">What we do</span>
        <h2 className="wwd-title">Technology and talent, end to end</h2>
        <p className="wwd-sub">
          For over two decades ATRIBS has helped enterprises adopt technology
          with confidence, from secure data and AI to testing and the people to
          run it all.
        </p>
      </div>

      <div className="wwd-grid">
        {SERVICES.map(({ title, desc, items, Motif, span, tint }, i) => (
          <motion.article
            key={title}
            className={`wwd-card ${span}`}
            style={{ "--tint": tint }}
            onMouseMove={handleMove}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.6,
              delay: i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="wwd-glow" />

            <div className="wwd-top">
              <span className="wwd-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="wwd-arrow">
                <ArrowUpRight size={18} />
              </span>
            </div>

            <div className="wwd-art">
              <Motif />
            </div>

            <div className="wwd-bottom">
              <h3>{title}</h3>
              <p>{desc}</p>
              <ul className="wwd-items">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Styles ---------- */

const css = `
.wwd-section {
  --red: #e11d2e;
  --red-soft: rgba(225, 29, 46, 0.14);
  --ink: #0d0d10;
  --muted: #5d5d63;
  background: #f7f6f4;
  color: var(--ink);
  padding: 120px 24px;
}

.wwd-head { max-width: 760px; margin: 0 auto 72px; text-align: center; }
.wwd-eyebrow {
  font-size: 13px; font-weight: 700; letter-spacing: 0.16em;
  text-transform: uppercase; color: var(--red);
}
.wwd-title {
  margin: 18px 0 20px;
  font-size: clamp(38px, 6vw, 68px);
  line-height: 1.04; font-weight: 800; letter-spacing: -0.045em;
}
.wwd-sub { color: var(--muted); font-size: 18px; line-height: 1.65; margin: 0 auto; max-width: 640px; }

.wwd-grid {
  max-width: 1180px; margin: 0 auto;
  display: grid; grid-template-columns: repeat(12, 1fr);
  grid-auto-rows: 400px; gap: 18px;
}
.wwd-s5 { grid-column: span 5; }
.wwd-s4 { grid-column: span 4; }
.wwd-s3 { grid-column: span 3; }

.wwd-card {
  position: relative; overflow: hidden; cursor: pointer;
  display: flex; flex-direction: column; justify-content: space-between;
  padding: 24px; border-radius: 28px;
  background: radial-gradient(circle at 50% 36%, var(--tint) 0%, #fff 78%);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 1px 2px rgba(20, 10, 10, 0.04), 0 12px 32px -12px rgba(120, 30, 30, 0.12);
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s;
  --mx: 50%; --my: 50%;
}
.wwd-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 1px 2px rgba(20, 10, 10, 0.04), 0 24px 48px -14px rgba(225, 29, 46, 0.28);
}

.wwd-glow {
  position: absolute; inset: 0; pointer-events: none; opacity: 0;
  background: radial-gradient(300px circle at var(--mx) var(--my), rgba(225, 29, 46, 0.12), transparent 65%);
  transition: opacity 0.3s;
}
.wwd-card:hover .wwd-glow { opacity: 1; }

.wwd-top { position: relative; z-index: 2; display: flex; justify-content: space-between; align-items: center; }
.wwd-index {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 13px; font-weight: 600; color: var(--red); letter-spacing: 0.08em;
}
.wwd-arrow {
  width: 36px; height: 36px; border-radius: 50%;
  display: grid; place-items: center;
  background: #fff; color: var(--ink);
  box-shadow: 0 4px 12px rgba(20, 10, 10, 0.08);
  transition: all 0.35s;
}
.wwd-card:hover .wwd-arrow { background: var(--red); color: #fff; transform: rotate(45deg); }

.wwd-art { position: relative; z-index: 1; flex: 1; display: grid; place-items: center; min-height: 0; padding: 8px 0; }
.wwd-motif { width: 100%; max-width: 280px; max-height: 100%; transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
.wwd-card:hover .wwd-motif { transform: scale(1.06); }

.wwd-bottom { position: relative; z-index: 2; }
.wwd-bottom h3 { margin: 0; font-size: 21px; font-weight: 800; letter-spacing: -0.025em; }
.wwd-bottom p { margin: 6px 0 0; font-size: 14px; line-height: 1.5; color: var(--muted); }
.wwd-items { list-style: none; margin: 14px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.wwd-items li {
  font-size: 11.5px; font-weight: 600; padding: 5px 10px; border-radius: 999px;
  background: rgba(255, 255, 255, 0.85); color: var(--ink);
  border: 1px solid rgba(225, 29, 46, 0.14);
  transition: background 0.3s, color 0.3s, border-color 0.3s;
}
.wwd-card:hover .wwd-items li { border-color: rgba(225, 29, 46, 0.4); }
.wwd-items li:hover { background: var(--red); color: #fff; }

/* ----- Motif shapes ----- */
.wwd-ring { stroke: var(--red); stroke-opacity: 0.3; stroke-width: 1.4; stroke-dasharray: 3 6; }
.wwd-shield { fill: rgba(225, 29, 46, 0.08); stroke: var(--red); stroke-width: 2.2; stroke-linejoin: round; }
.wwd-scan { fill: rgba(225, 29, 46, 0.22); }
.wwd-check-stroke { stroke: var(--red); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }

.wwd-grid-line { stroke: rgba(20, 10, 10, 0.07); stroke-width: 1; }
.wwd-area { fill: rgba(225, 29, 46, 0.1); }
.wwd-line { stroke: var(--red); stroke-width: 3; stroke-linecap: round; }
.wwd-dot { fill: #fff; stroke: var(--red); stroke-width: 3; filter: drop-shadow(0 0 6px rgba(225, 29, 46, 0.6)); }

.wwd-node { fill: var(--red); }
.wwd-node-dim { fill: var(--red); opacity: 0.4; }
.wwd-core { fill: #fff; stroke: var(--red); stroke-width: 2.4; filter: drop-shadow(0 6px 12px rgba(225, 29, 46, 0.25)); }
.wwd-core-text { font-size: 16px; font-weight: 800; fill: var(--red); font-family: inherit; letter-spacing: -0.02em; }

.wwd-flow { stroke: var(--red); stroke-width: 2.4; stroke-dasharray: 4 5; stroke-linecap: round; }
.wwd-box { fill: #fff; stroke: rgba(225, 29, 46, 0.35); stroke-width: 1.6; }
.wwd-box-solid { fill: var(--red); stroke: var(--red); filter: drop-shadow(0 8px 14px rgba(225, 29, 46, 0.35)); }
.wwd-bit { fill: var(--red); }
.wwd-bit-white { fill: #fff; }
.wwd-dim { opacity: 0.35; }

.wwd-row { fill: #fff; stroke: rgba(225, 29, 46, 0.12); stroke-width: 1.2; filter: drop-shadow(0 4px 10px rgba(120, 30, 30, 0.08)); }
.wwd-tick-bg { fill: rgba(225, 29, 46, 0.12); }
.wwd-tick { stroke: var(--red); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }

.wwd-card-front { fill: #fff; stroke: rgba(225, 29, 46, 0.15); filter: drop-shadow(0 10px 18px rgba(120, 30, 30, 0.16)); }
.wwd-avatar { fill: rgba(225, 29, 46, 0.14); }
.wwd-avatar-face { fill: var(--red); }
.wwd-avatar-face-stroke { stroke: var(--red); stroke-width: 3.6; stroke-linecap: round; }
.wwd-pill { fill: var(--red); }
.wwd-pill-text { font-size: 10px; font-weight: 700; fill: #fff; font-family: inherit; }
.wwd-back1 { opacity: 0.5; }
.wwd-back2 { opacity: 0.8; }

/* ----- Motif animation ----- */
.wwd-spin { transform-box: fill-box; transform-origin: center; animation: wwd-spin 24s linear infinite; }
@keyframes wwd-spin { to { transform: rotate(360deg); } }

.wwd-scan { animation: wwd-scan 3s ease-in-out infinite; }
@keyframes wwd-scan { 0% { transform: translateY(0); opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } 100% { transform: translateY(112px); opacity: 0; } }

.wwd-draw { stroke-dasharray: 60; animation: wwd-draw 3s ease-in-out infinite; }
@keyframes wwd-draw { 0% { stroke-dashoffset: 60; } 40%, 85% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 60; } }

.wwd-draw-line { stroke-dasharray: 400; animation: wwd-draw-line 4s ease-in-out infinite; }
@keyframes wwd-draw-line { 0% { stroke-dashoffset: 400; } 70%, 100% { stroke-dashoffset: 0; } }

.wwd-orbit { transform-box: view-box; transform-origin: 110px 70px; animation: wwd-spin 10s linear infinite; }

.wwd-flow { animation: wwd-dash 1s linear infinite; }
@keyframes wwd-dash { to { stroke-dashoffset: -9; } }

.wwd-tick { stroke-dasharray: 20; stroke-dashoffset: 20; animation: wwd-tick 3.6s ease-in-out infinite; }
.wwd-tick-1 { animation-delay: 0.6s; }
.wwd-tick-2 { animation-delay: 1.2s; }
@keyframes wwd-tick { 0% { stroke-dashoffset: 20; } 15%, 80% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 20; } }

.wwd-front { animation: wwd-bob 4s ease-in-out infinite; }
@keyframes wwd-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }

.wwd-badge { transform-box: fill-box; transform-origin: center; animation: wwd-pop 4s ease-in-out infinite; }
@keyframes wwd-pop { 0%, 30% { transform: scale(0); } 45%, 90% { transform: scale(1); } 100% { transform: scale(0); } }

@media (max-width: 1024px) {
  .wwd-s5, .wwd-s4, .wwd-s3 { grid-column: span 6; }
  .wwd-grid { grid-auto-rows: 380px; }
}
@media (max-width: 640px) {
  .wwd-section { padding: 80px 16px; }
  .wwd-s5, .wwd-s4, .wwd-s3 { grid-column: span 12; }
  .wwd-grid { grid-auto-rows: auto; }
  .wwd-art { min-height: 160px; }
}
@media (prefers-reduced-motion: reduce) {
  .wwd-motif *, .wwd-motif { animation: none !important; }
}
`;
