"use client";

import { useState } from "react";

const LETTERS = [
  {
    letter: "A",
    word: "Amalgam",
    text: "of quality, results and people centric approach",
    tint: "#fdeaea",
  },
  {
    letter: "T",
    word: "Team",
    text: "work targeting the pinnacle of client satisfaction.",
    tint: "#fff0e8",
  },
  {
    letter: "R",
    word: "Robust",
    text: "work style to Revolutionise business practices.",
    tint: "#fde7ea",
  },
  {
    letter: "I",
    word: "Innovative",
    text: "methodologies combined with Insightful delivery.",
    tint: "#fff3ec",
  },
  {
    letter: "B",
    word: "Business",
    text: "Transformation & value addition through IT.",
    tint: "#fdecec",
  },
  {
    letter: "S",
    word: "Strategic",
    text: "Focus coupled with shared values to drive delivery excellence.",
    tint: "#fbe9ed",
  },
];

export default function AtribsMeaning() {
  const [active, setActive] = useState(0);

  return (
    <section className="atr-section">
      <style>{css}</style>

      <div className="atr-head">
        <span className="atr-eyebrow">What our name stands for</span>
        <h2 className="atr-title" aria-label="ATRIBS">
          {LETTERS.map(({ letter }, i) => (
            <span key={letter} className={i === active ? "on" : ""}>
              {letter}
            </span>
          ))}
        </h2>
      </div>

      <ul className="atr-row">
        {LETTERS.map(({ letter, word, text, tint }, i) => {
          const isActive = i === active;
          return (
            <li key={letter} className="atr-item">
              <button
                type="button"
                className={`atr-panel ${isActive ? "active" : ""}`}
                style={{ "--tint": tint }}
                aria-expanded={isActive}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="atr-index">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="atr-letter-idle">{letter}</span>
                <span className="atr-letter-mark" aria-hidden="true">
                  {letter}
                </span>

                <span className="atr-content">
                  <span className="atr-word">
                    <b>{word.charAt(0)}</b>
                    {word.slice(1)}
                  </span>
                  <span className="atr-text">{text}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const css = `
.atr-section {
  --red: #e11d2e;
  --ink: #0d0d10;
  background: #f7f6f4;
  color: var(--ink);
  padding: 120px 24px;
}

.atr-head { max-width: 1180px; margin: 0 auto 56px; text-align: center; }
.atr-eyebrow {
  font-size: 13px; font-weight: 700; letter-spacing: 0.16em;
  text-transform: uppercase; color: var(--red);
}
.atr-title {
  margin: 14px 0 0; display: flex; justify-content: center; gap: 0.02em;
  font-size: clamp(56px, 10vw, 120px); line-height: 1; font-weight: 800; letter-spacing: -0.04em;
}
.atr-title span { color: rgba(13, 13, 16, 0.14); transition: color 0.4s, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
.atr-title span.on { color: var(--red); transform: translateY(-6px); }

.atr-row {
  max-width: 1180px; margin: 0 auto; padding: 0; list-style: none;
  display: flex; gap: 14px; height: 440px;
}
.atr-item { display: flex; flex: 1 1 0; min-width: 0; transition: flex-grow 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
.atr-item:has(.atr-panel.active) { flex-grow: 4.4; }

.atr-panel {
  position: relative; width: 100%; overflow: hidden; cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.9); border-radius: 28px;
  padding: 22px; text-align: left; font: inherit; color: inherit;
  background: radial-gradient(circle at 50% 35%, var(--tint) 0%, #fff 80%);
  box-shadow: 0 1px 2px rgba(20, 10, 10, 0.04), 0 12px 32px -12px rgba(120, 30, 30, 0.12);
  transition: background 0.5s, box-shadow 0.5s, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}
.atr-panel:not(.active):hover { transform: translateY(-4px); }
.atr-panel:focus-visible { outline: 2px solid var(--red); outline-offset: 3px; }
.atr-panel.active {
  border-color: transparent; color: #fff;
  background:
    radial-gradient(circle at 85% 100%, rgba(255, 255, 255, 0.18), transparent 55%),
    linear-gradient(160deg, #ef2b3c 0%, #b8101e 100%);
  box-shadow: 0 28px 56px -18px rgba(225, 29, 46, 0.5);
}

.atr-index {
  position: absolute; top: 22px; left: 22px; z-index: 2;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 13px; font-weight: 600; letter-spacing: 0.08em;
  color: var(--red); transition: color 0.4s;
}
.atr-panel.active .atr-index { color: rgba(255, 255, 255, 0.8); }

.atr-letter-idle {
  position: absolute; inset: 0; display: grid; place-items: center;
  font-size: clamp(56px, 8vw, 96px); font-weight: 800; letter-spacing: -0.04em;
  color: var(--red); opacity: 1; transition: opacity 0.3s, transform 0.5s;
}
.atr-panel:not(.active):hover .atr-letter-idle { transform: scale(1.12); }
.atr-panel.active .atr-letter-idle { opacity: 0; transform: scale(0.6); }

.atr-letter-mark {
  position: absolute; right: -18px; bottom: -64px; z-index: 0;
  font-size: 340px; line-height: 1; font-weight: 800; letter-spacing: -0.06em;
  color: rgba(255, 255, 255, 0.14);
  opacity: 0; transform: translateY(40px);
  transition: opacity 0.5s 0.15s, transform 0.7s 0.1s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}
.atr-panel.active .atr-letter-mark { opacity: 1; transform: translateY(0); }

.atr-content {
  position: absolute; left: 28px; bottom: 28px; z-index: 2; width: 340px;
  display: flex; flex-direction: column; gap: 12px;
  opacity: 0; transform: translateY(16px);
  transition: opacity 0.25s, transform 0.25s;
}
.atr-panel.active .atr-content {
  opacity: 1; transform: translateY(0);
  transition: opacity 0.5s 0.25s, transform 0.6s 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.atr-word { font-size: 38px; font-weight: 800; letter-spacing: -0.03em; line-height: 1.05; }
.atr-word b { font-weight: 800; border-bottom: 4px solid #fff; padding-bottom: 1px; }
.atr-text { font-size: 18px; line-height: 1.5; color: rgba(255, 255, 255, 0.88); }

@media (max-width: 760px) {
  .atr-section { padding: 80px 16px; }
  .atr-row { flex-direction: column; height: auto; gap: 10px; }
  .atr-item, .atr-item:has(.atr-panel.active) { flex: none; transition: none; }
  .atr-panel { height: 88px; border-radius: 22px; transition: height 0.5s cubic-bezier(0.22, 1, 0.36, 1), background 0.5s; }
  .atr-panel.active { height: 270px; }
  .atr-index { left: auto; right: 22px; }
  .atr-letter-idle { inset: 0 auto 0 26px; font-size: 52px; }
  .atr-letter-mark { font-size: 240px; bottom: -48px; }
  .atr-content { width: auto; left: 22px; right: 22px; bottom: 22px; }
  .atr-word { font-size: 30px; }
  .atr-text { font-size: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .atr-item, .atr-panel, .atr-content, .atr-letter-mark, .atr-letter-idle { transition: none !important; }
}
`;
