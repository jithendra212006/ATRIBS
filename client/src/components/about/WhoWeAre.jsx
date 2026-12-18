"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

/* ---------- Motifs (light red, one per tab) ---------- */

const AboutMotif = () => (
  <svg viewBox="0 0 300 260" className="wwa-motif" fill="none">
    <g className="wwa-drift-l">
      <circle cx="120" cy="130" r="72" className="wwa-c1" />
    </g>
    <g className="wwa-drift-r">
      <circle cx="180" cy="130" r="72" className="wwa-c2" />
    </g>
    <path
      d="M150 71 A72 72 0 0 1 150 189 A72 72 0 0 1 150 71 Z"
      className="wwa-lens"
    />
    <circle cx="150" cy="130" r="7" className="wwa-spot" />
    <circle cx="150" cy="130" r="7" className="wwa-ping" />
  </svg>
);

const MissionMotif = () => (
  <svg viewBox="0 0 300 260" className="wwa-motif" fill="none">
    <circle cx="150" cy="130" r="104" className="wwa-ring" />
    <circle cx="150" cy="130" r="72" className="wwa-ring wwa-ring-mid" />
    <circle cx="150" cy="130" r="40" className="wwa-ring wwa-ring-fill" />
    <g className="wwa-needle">
      <path d="M150 130 L150 36" className="wwa-needle-line" />
      <path d="M150 26 L158 44 L142 44 Z" className="wwa-needle-head" />
    </g>
    <circle cx="150" cy="130" r="9" className="wwa-spot" />
  </svg>
);

const TEAM_DOTS = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
  return {
    x: +(150 + 100 * Math.cos(a)).toFixed(1),
    y: +(130 + 100 * Math.sin(a)).toFixed(1),
  };
});

const TeamMotif = () => (
  <svg viewBox="0 0 300 260" className="wwa-motif" fill="none">
    <circle cx="150" cy="130" r="100" className="wwa-ring" />
    {TEAM_DOTS.map((d, i) => (
      <circle
        key={i}
        cx={d.x}
        cy={d.y}
        r="11"
        className="wwa-person"
        style={{ animationDelay: `${i * 0.22}s` }}
      />
    ))}
    <text x="150" y="140" textAnchor="middle" className="wwa-big-num">
      12
    </text>
    <text x="150" y="162" textAnchor="middle" className="wwa-small-label">
      nationalities
    </text>
  </svg>
);

const LearnMotif = () => (
  <svg viewBox="0 0 300 260" className="wwa-motif" fill="none">
    {[0, 1, 2, 3].map((i) => (
      <rect
        key={i}
        x={40 + i * 60}
        y={220 - (40 + i * 40)}
        width="48"
        height={40 + i * 40}
        rx="12"
        className="wwa-step"
        style={{ opacity: 0.22 + i * 0.2 }}
      />
    ))}
    <path d="M64 166 L124 126 L184 86 L244 46" className="wwa-climb" />
    <circle r="9" className="wwa-ball">
      <animateMotion
        dur="4s"
        repeatCount="indefinite"
        path="M64 166 L124 126 L184 86 L244 46"
      />
    </circle>
  </svg>
);

/* ---------- Content (same text as the current site) ---------- */

const TABS = [
  {
    label: "About us",
    Motif: AboutMotif,
    text: (
      <>
        At our core, we strive to be the forefront of the Information Technology
        industry, setting the standard as a market leader. We believe in the
        power of collaboration, working hand in hand with our clients to achieve
        shared success. By fostering a culture of empowerment, we inspire our
        employees to push boundaries, explore new ideas, and innovate in their
        roles.
      </>
    ),
  },
  {
    label: "Our mission",
    Motif: MissionMotif,
    text: (
      <>
        To be a market leader in Information technology industry through
        collaborative approach with the clients while empowering our employees
        to explore and innovate in their roles for the present and the future.
      </>
    ),
  },
  {
    label: "Our team",
    Motif: TeamMotif,
    text: (
      <>
        Our Leadership team comprises of seasoned professionals across Banking
        &amp; Finance, Software Development, Human Resources Management, ERP,
        Quality Assurance, Business Process Consulting and other facets of
        management. We take pride in having associates across 12 nationalities
        adding to our workforce diversity &amp; culture for an enriching
        experience.
      </>
    ),
  },
  {
    label: "Learn-Develop",
    Motif: LearnMotif,
    text: (
      <>
        At ATRIBS Global, we are committed to nurturing talent and fostering
        growth. Our dedicated training arm, Shield Skill Hub{" "}
        <a
          href="https://www.shieldskillhub.com"
          target="_blank"
          rel="noreferrer"
        >
          www.shieldskillhub.com
        </a>
        , bridges the gap between industry demands and workforce capabilities.
        Shield Skill Hub empowers individuals and organizations with advanced
        skills in emerging technologies, software development, and professional
        excellence. Join us at Shield Skill Hub to elevate your skills and
        achieve a brighter, successful future.
      </>
    ),
  },
];

/* ---------- Component ---------- */

export default function WhoWeAre() {
  const [index, setIndex] = useState(0);
  const { label, text, Motif } = TABS[index];
  const go = (dir) => setIndex((i) => (i + dir + TABS.length) % TABS.length);

  return (
    <section className="wwa-section">
      <style>{css}</style>

      <div className="wwa-head">
        <span className="wwa-eyebrow">Who we are</span>
        <h2 className="wwa-title">
          Powered by <em>people</em>
        </h2>
      </div>

      <div className="wwa-tabs" role="tablist">
        {TABS.map((tab, i) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={`wwa-tab ${i === index ? "on" : ""}`}
            onClick={() => setIndex(i)}
          >
            {i === index && (
              <motion.span
                layoutId="wwa-pill"
                className="wwa-pill"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="wwa-tab-label">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="wwa-card" role="tabpanel">
        <div className="wwa-art">
          <div className="wwa-blob" />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              className="wwa-art-inner"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.35 }}
            >
              <Motif />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="wwa-body">
          <div className="wwa-meta">
            <span className="wwa-count">
              {String(index + 1).padStart(2, "0")}{" "}
              <i>/ {String(TABS.length).padStart(2, "0")}</i>
            </span>
            <span className="wwa-label">{label}</span>
          </div>

          <div className="wwa-text-wrap">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                className="wwa-text"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                {text}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="wwa-controls">
            <div className="wwa-arrows">
              <button
                type="button"
                aria-label="Previous"
                onClick={() => go(-1)}
              >
                <ArrowLeft size={18} />
              </button>
              <button type="button" aria-label="Next" onClick={() => go(1)}>
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="wwa-dots">
              {TABS.map((t, i) => (
                <span key={t.label} className={i === index ? "on" : ""} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Styles ---------- */

const css = `
.wwa-section {
  --red: #ff6b73;
  --red-text: #ef5660;
  --red-1: #fff1f1;
  --red-2: #ffe2e3;
  --ink: #17171b;
  --muted: #4a4a52;
  background: #fffaf9;
  color: var(--ink);
  padding: 110px 24px;
}

.wwa-head { text-align: center; margin-bottom: 36px; }
.wwa-eyebrow {
  font-size: 13px; font-weight: 700; letter-spacing: 0.16em;
  text-transform: uppercase; color: var(--red-text);
}
.wwa-title {
  margin: 14px 0 0; font-size: clamp(40px, 6.4vw, 76px);
  line-height: 1.03; font-weight: 800; letter-spacing: -0.045em;
}
.wwa-title em { font-style: normal; color: var(--red); }

.wwa-tabs {
  display: flex; width: fit-content; max-width: 100%; margin: 0 auto 28px;
  padding: 6px; gap: 2px; overflow-x: auto; scrollbar-width: none;
  background: #fff; border: 1px solid var(--red-2); border-radius: 999px;
  box-shadow: 0 8px 24px -14px rgba(255, 107, 115, 0.4);
}
.wwa-tabs::-webkit-scrollbar { display: none; }
.wwa-tab {
  position: relative; border: 0; background: none; cursor: pointer; white-space: nowrap;
  padding: 12px 22px; border-radius: 999px; font: inherit; font-size: 15px; font-weight: 600;
  color: var(--muted); transition: color 0.25s;
}
.wwa-tab:hover, .wwa-tab.on { color: var(--ink); }
.wwa-tab:focus-visible { outline: 2px solid var(--red); outline-offset: 2px; }
.wwa-pill { position: absolute; inset: 0; border-radius: 999px; background: var(--red-2); }
.wwa-tab-label { position: relative; z-index: 1; }

.wwa-card {
  max-width: 1100px; margin: 0 auto;
  display: grid; grid-template-columns: 1fr 1.1fr; min-height: 440px;
  background: #fff; border: 1px solid var(--red-2); border-radius: 36px; overflow: hidden;
  box-shadow: 0 30px 60px -30px rgba(255, 107, 115, 0.35);
}

.wwa-art {
  position: relative; display: grid; place-items: center; padding: 32px; overflow: hidden;
  background: radial-gradient(circle at 50% 45%, var(--red-2) 0%, var(--red-1) 60%, #fff8f7 100%);
}
.wwa-blob {
  position: absolute; width: 360px; height: 360px; border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.9), transparent 70%);
  filter: blur(10px);
}
.wwa-art-inner { position: relative; width: 100%; max-width: 340px; }
.wwa-motif { width: 100%; height: auto; display: block; }

.wwa-body { display: flex; flex-direction: column; justify-content: space-between; gap: 24px; padding: 44px 48px; }
.wwa-meta { display: flex; align-items: center; justify-content: space-between; }
.wwa-count {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 14px; font-weight: 700; color: var(--red-text); letter-spacing: 0.06em;
}
.wwa-count i { font-style: normal; color: #c9c9d0; font-weight: 500; }
.wwa-label {
  font-size: 13px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
  padding: 7px 14px; border-radius: 999px; background: var(--red-1); color: var(--red-text);
}

.wwa-text-wrap { flex: 1; display: flex; align-items: center; }
.wwa-text { margin: 0; font-size: 19px; line-height: 1.7; color: var(--muted); }
.wwa-text a {
  color: var(--red-text); font-weight: 700; text-decoration: none;
  border-bottom: 2px solid var(--red-2); transition: border-color 0.2s;
}
.wwa-text a:hover { border-color: var(--red); }

.wwa-controls { display: flex; align-items: center; justify-content: space-between; }
.wwa-arrows { display: flex; gap: 10px; }
.wwa-arrows button {
  width: 44px; height: 44px; border-radius: 50%; cursor: pointer;
  display: grid; place-items: center; color: var(--ink);
  background: #fff; border: 1px solid var(--red-2);
  transition: background 0.25s, border-color 0.25s, transform 0.25s;
}
.wwa-arrows button:hover { background: var(--red-2); border-color: var(--red); transform: translateY(-2px); }
.wwa-arrows button:focus-visible { outline: 2px solid var(--red); outline-offset: 2px; }
.wwa-dots { display: flex; gap: 6px; }
.wwa-dots span { width: 8px; height: 8px; border-radius: 999px; background: var(--red-2); transition: all 0.35s; }
.wwa-dots span.on { width: 28px; background: var(--red); }

/* ----- Motif shapes ----- */
.wwa-c1 { fill: rgba(255, 107, 115, 0.26); stroke: var(--red); stroke-width: 1.6; }
.wwa-c2 { fill: rgba(255, 107, 115, 0.16); stroke: var(--red); stroke-width: 1.6; stroke-dasharray: 5 6; }
.wwa-lens { fill: rgba(255, 255, 255, 0.75); }
.wwa-spot { fill: var(--red); }
.wwa-ping { fill: none; stroke: var(--red); stroke-width: 2; transform-box: fill-box; transform-origin: center; animation: wwa-ping 2.4s ease-out infinite; }

.wwa-ring { stroke: var(--red); stroke-opacity: 0.35; stroke-width: 1.5; stroke-dasharray: 3 7; }
.wwa-ring-mid { stroke-opacity: 0.5; }
.wwa-ring-fill { fill: rgba(255, 255, 255, 0.7); stroke-dasharray: none; stroke-opacity: 0.5; }
.wwa-needle-line { stroke: var(--red); stroke-width: 4; stroke-linecap: round; }
.wwa-needle-head { fill: var(--red); }

.wwa-person { fill: var(--red); transform-box: fill-box; transform-origin: center; animation: wwa-pulse 2.6s ease-in-out infinite; }
.wwa-big-num { font-size: 52px; font-weight: 800; fill: var(--ink); font-family: inherit; letter-spacing: -0.04em; }
.wwa-small-label { font-size: 13px; font-weight: 600; fill: var(--red-text); font-family: inherit; letter-spacing: 0.06em; }

.wwa-step { fill: var(--red); }
.wwa-climb { stroke: var(--red); stroke-width: 2; stroke-dasharray: 4 6; stroke-linecap: round; stroke-opacity: 0.7; }
.wwa-ball { fill: #fff; stroke: var(--red); stroke-width: 3.5; filter: drop-shadow(0 4px 8px rgba(255, 107, 115, 0.5)); }

/* ----- Motif animation ----- */
.wwa-drift-l { animation: wwa-drift-l 5s ease-in-out infinite; }
.wwa-drift-r { animation: wwa-drift-r 5s ease-in-out infinite; }
@keyframes wwa-drift-l { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(12px); } }
@keyframes wwa-drift-r { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-12px); } }
@keyframes wwa-ping { 0% { transform: scale(1); opacity: 0.9; } 100% { transform: scale(4); opacity: 0; } }

.wwa-needle { transform-box: view-box; transform-origin: 150px 130px; animation: wwa-swing 6s ease-in-out infinite; }
@keyframes wwa-swing { 0%, 100% { transform: rotate(-28deg); } 50% { transform: rotate(32deg); } }

@keyframes wwa-pulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: 0.45; } }

@media (max-width: 860px) {
  .wwa-section { padding: 80px 16px; }
  .wwa-card { grid-template-columns: 1fr; }
  .wwa-art { padding: 24px; }
  .wwa-art-inner { max-width: 240px; }
  .wwa-body { padding: 28px 24px 24px; }
  .wwa-text { font-size: 17px; }
}
@media (prefers-reduced-motion: reduce) {
  .wwa-motif *, .wwa-motif { animation: none !important; }
}
`;
