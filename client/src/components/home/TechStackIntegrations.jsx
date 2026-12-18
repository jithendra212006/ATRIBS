"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  FaAws,
  FaJava,
  FaMicrosoft,
  FaApple,
  FaAndroid,
  FaInfinity,
} from "react-icons/fa";
import {
  SiFlutter,
  SiReact,
  SiAngular,
  SiVuedotjs,
  SiMongodb,
  SiDotnet,
  SiApachegroovy,
  SiElixir,
  SiGo,
  SiSpring,
  SiRedis,
  SiPostgresql,
  SiPython,
  SiNodedotjs,
  SiApachehadoop,
  SiApachespark,
} from "react-icons/si";
import { Database } from "lucide-react";

/* ------------------------------------------------------------------ */
/* DATA: 4 layers x 6 technologies = 24                                */
/* ------------------------------------------------------------------ */
const TECHNOLOGIES = [
  { name: "React", Icon: SiReact, color: "#61DAFB", category: "Application" },
  {
    name: "Angular",
    Icon: SiAngular,
    color: "#DD0031",
    category: "Application",
  },
  { name: "Vue", Icon: SiVuedotjs, color: "#4FC08D", category: "Application" },
  {
    name: "Flutter",
    Icon: SiFlutter,
    color: "#02569B",
    category: "Application",
  },
  {
    name: "Node.js",
    Icon: SiNodedotjs,
    color: "#339933",
    category: "Application",
  },
  {
    name: "iOS / Android",
    Icon: null,
    color: "#111111",
    category: "Application",
    mobile: true,
  },

  { name: "MongoDB", Icon: SiMongodb, color: "#47A248", category: "Data" },
  {
    name: "PostgreSQL",
    Icon: SiPostgresql,
    color: "#4169E1",
    category: "Data",
  },
  { name: "Redis", Icon: SiRedis, color: "#DC382D", category: "Data" },
  { name: "Oracle", Icon: Database, color: "#F80000", category: "Data" },
  { name: "SQL Server", Icon: Database, color: "#CC2927", category: "Data" },
  { name: "Python", Icon: SiPython, color: "#3776AB", category: "Data" },

  { name: "AWS", Icon: FaAws, color: "#FF9900", category: "Compute" },
  { name: ".NET", Icon: SiDotnet, color: "#512BD4", category: "Compute" },
  { name: "Java", Icon: FaJava, color: "#ED8B00", category: "Compute" },
  { name: "Go", Icon: SiGo, color: "#00ADD8", category: "Compute" },
  { name: "Spring", Icon: SiSpring, color: "#6DB33F", category: "Compute" },
  { name: "C#", Icon: SiDotnet, color: "#239120", category: "Compute" },

  {
    name: "DevOps",
    Icon: FaInfinity,
    color: "#0DB7ED",
    category: "Infrastructure",
  },
  {
    name: "Hadoop",
    Icon: SiApachehadoop,
    color: "#66CCFF",
    category: "Infrastructure",
  },
  {
    name: "Spark",
    Icon: SiApachespark,
    color: "#E25A1C",
    category: "Infrastructure",
  },
  {
    name: "Microsoft",
    Icon: FaMicrosoft,
    color: "#737373",
    category: "Infrastructure",
  },
  {
    name: "Groovy",
    Icon: SiApachegroovy,
    color: "#4298B8",
    category: "Infrastructure",
  },
  {
    name: "Elixir",
    Icon: SiElixir,
    color: "#4B275F",
    category: "Infrastructure",
  },
];

const CATEGORIES = ["Application", "Data", "Compute", "Infrastructure"];

// One orbit per layer. roll = small wobble so the rings aren't parallel.
const RING_CFG = [
  { speed: 0.28, roll: -0.1 },
  { speed: -0.21, roll: 0.14 },
  { speed: 0.16, roll: -0.06 },
  { speed: -0.12, roll: 0.1 },
];

const MAX_CANVAS = 560;
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ------------------------------------------------------------------ */
/* RESPONSIVE GEOMETRY                                                 */
/* Everything is derived from the real container width, so nothing is  */
/* shrunk with CSS scale (which made text and tap targets tiny).       */
/* ------------------------------------------------------------------ */
function getGeo(width) {
  const size = clamp(Math.round(width || MAX_CANVAS), 240, MAX_CANVAS);
  const compact = size < 480;

  const tile = compact ? clamp(Math.round(size * 0.095), 28, 40) : 48;
  const core = compact ? clamp(Math.round(size * 0.25), 68, 108) : 150;
  const half = size / 2;

  const rOut = half - tile * 0.65 - 6; // outer ring stays inside the canvas
  const rIn = core / 2 + tile / 2 + 8; // inner ring clears the core
  const R = [0, 1, 2, 3].map((k) => rIn + ((rOut - rIn) * k) / 3);

  return {
    size,
    height: compact ? Math.round(size * 0.78) : size, // phones: no dead space
    compact,
    tile,
    core,
    R,
    glyph: Math.round(tile * (compact ? 0.5 : 0.42)),
    focal: size * 1.96, // perspective strength
    elev: compact ? 0.5 : 0.38, // camera elevation (radians)
  };
}

function TechGlyph({ tech, size = 20 }) {
  if (tech.mobile) {
    return (
      <span className="flex items-center">
        <FaApple size={size * 0.7} color="#111" />
        <FaAndroid size={size * 0.7} color="#3DDC84" />
      </span>
    );
  }
  const Icon = tech.Icon;
  return <Icon size={size} color={tech.color} />;
}

/* ------------------------------------------------------------------ */
/* MAIN                                                                */
/* ------------------------------------------------------------------ */
export default function TechStackIntegrations() {
  const sectionRef = useRef(null);
  const wrapRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.2 });
  const reduced = useReducedMotion();

  const [boxW, setBoxW] = useState(0);
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);
  const [activeCat, setActiveCat] = useState(null);

  const rings = useMemo(
    () =>
      CATEGORIES.map((cat) => ({
        cat,
        items: TECHNOLOGIES.filter((t) => t.category === cat),
      })),
    [],
  );

  const geo = useMemo(() => getGeo(boxW), [boxW]);
  const current = hovered || selected;

  // live values read by the animation loop (no re-renders per frame)
  const geoRef = useRef(geo);
  geoRef.current = geo;
  const S = useRef({
    ang: [0, 1.2, 2.4, 3.6],
    yaw: 0,
    yawVel: 0,
    elev: 0.4,
    elevTarget: 0.4,
    appear: 0,
    speed: 1,
    dim: [1, 1, 1, 1],
  });
  const flags = useRef({ paused: false, cat: null, dragging: false });
  const itemEls = useRef({});
  const pathEls = useRef([]);
  const drag = useRef({ x: 0, y: 0, t: 0, moved: 0 });

  useEffect(() => {
    flags.current.paused = !!current;
  }, [current]);
  useEffect(() => {
    flags.current.cat = activeCat;
  }, [activeCat]);
  useEffect(() => {
    S.current.elevTarget = geo.elev;
  }, [geo.elev]);

  // measure the column the orbit lives in
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    setBoxW(el.clientWidth);
    const ro = new ResizeObserver(([e]) => setBoxW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* ---------------- 3D animation loop ---------------- */
  useEffect(() => {
    if (!inView) return;
    let raf;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = S.current;
      const f = flags.current;
      const g = geoRef.current;

      s.appear = Math.min(1, s.appear + dt / 1.4);
      const a = 1 - Math.pow(1 - s.appear, 3); // ease-out cubic

      const speedTarget = reduced ? 0 : f.paused ? 0.08 : 1;
      s.speed += (speedTarget - s.speed) * Math.min(1, dt * 4);

      if (!f.dragging) {
        s.yaw += s.yawVel * dt;
        s.yawVel *= Math.pow(0.05, dt); // inertia after a flick
        s.elevTarget += (g.elev - s.elevTarget) * Math.min(1, dt * 0.5); // settles back
      }
      s.elev += (s.elevTarget - s.elev) * Math.min(1, dt * 6);

      const ce = Math.cos(s.elev);
      const se = Math.sin(s.elev);

      rings.forEach((ring, k) => {
        const c = RING_CFG[k];
        const R = g.R[k] * a;
        const cr = Math.cos(c.roll);
        const sr = Math.sin(c.roll);

        s.ang[k] += c.speed * s.speed * dt;
        const dimT = f.cat && f.cat !== ring.cat ? 0.2 : 1;
        s.dim[k] += (dimT - s.dim[k]) * Math.min(1, dt * 6);

        // orbit line, projected with the same camera
        let d = "";
        for (let j = 0; j <= 72; j++) {
          const th = (j / 72) * TAU;
          const x0 = R * Math.cos(th);
          const z0 = R * Math.sin(th);
          const x1 = x0 * cr;
          const y1 = x0 * sr;
          const y2 = y1 * ce + z0 * se;
          const z2 = z0 * ce - y1 * se;
          const sc = g.focal / (g.focal - z2);
          d += `${j ? "L" : "M"}${(x1 * sc).toFixed(1)} ${(y2 * sc).toFixed(1)}`;
        }
        pathEls.current[k]?.setAttribute("d", d);

        // technologies on this orbit
        ring.items.forEach((t, i) => {
          const el = itemEls.current[t.name];
          if (!el) return;
          const th = s.ang[k] + s.yaw + (i / ring.items.length) * TAU;
          const x0 = R * Math.cos(th);
          const z0 = R * Math.sin(th);
          const x1 = x0 * cr;
          const y1 = x0 * sr;
          const y2 = y1 * ce + z0 * se;
          const z2 = z0 * ce - y1 * se;
          const sc = g.focal / (g.focal - z2);
          const depth = clamp((z2 / g.R[3] + 1) / 2, 0, 1); // 0 = far, 1 = near

          el.style.transform = `translate3d(${(x1 * sc).toFixed(1)}px, ${(y2 * sc).toFixed(1)}px, 0) translate(-50%, -50%) scale(${sc.toFixed(3)})`;
          el.style.opacity = ((0.4 + 0.6 * depth) * s.dim[k] * a).toFixed(3);
          el.style.zIndex = Math.round(z2) + 1000; // core sits at 1000: far icons pass behind it
          el.style.pointerEvents = s.dim[k] < 0.5 ? "none" : "auto";
        });
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, rings]);

  /* ---------------- drag to spin / tilt ---------------- */
  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const pointerType = e.pointerType;
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      t: performance.now(),
      moved: 0,
    };
    flags.current.dragging = true;

    const move = (ev) => {
      const now = performance.now();
      const dx = ev.clientX - drag.current.x;
      const dy = ev.clientY - drag.current.y;
      const dtm = Math.max(8, now - drag.current.t) / 1000;
      drag.current.moved += Math.abs(dx) + Math.abs(dy);
      drag.current.x = ev.clientX;
      drag.current.y = ev.clientY;
      drag.current.t = now;
      S.current.yaw += dx * 0.008;
      S.current.yawVel = clamp((dx * 0.008) / dtm, -5, 5);
      // vertical tilt only with a mouse: on touch, vertical swipes keep scrolling the page
      if (pointerType === "mouse") {
        S.current.elevTarget = clamp(
          S.current.elevTarget + dy * 0.006,
          0.1,
          1.15,
        );
      }
    };
    const up = () => {
      flags.current.dragging = false;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const toggleSelect = (t) => {
    if (drag.current.moved > 6) return; // that was a drag, not a tap
    setSelected((p) => (p?.name === t.name ? null : t));
  };

  // tapping empty space lets go (important on touch, where there is no hover)
  const onCanvasClick = (e) => {
    if (e.target === e.currentTarget && drag.current.moved <= 6)
      setSelected(null);
  };

  const ringHighlighted = (cat) =>
    activeCat ? activeCat === cat : current ? current.category === cat : false;

  const hit = 12; // extra invisible tap padding around each tile

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white px-4 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-28"
    >
      {/* grid-cols-1 + min-w-0 stop fixed-width children from stretching the column on phones */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-x-12 gap-y-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* HEADING */}
        <div className="min-w-0 max-w-xl lg:col-start-1 lg:row-start-1 lg:self-end">
          <h2
            className="text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-neutral-950 sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
          >
            Powerful tools
            <br />
            for digital
            <br />
            <span className="text-[#df2027]">excellence.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-neutral-500 sm:mt-6 sm:text-lg">
            A connected technology ecosystem powering modern applications,
            intelligent data and scalable digital infrastructure.
          </p>
        </div>

        {/* 3D ORBIT */}
        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div ref={wrapRef} className="w-full" style={{ height: geo.height }}>
            <div
              role="group"
              aria-label="Technology orbit. Drag sideways to rotate."
              onPointerDown={onPointerDown}
              onClick={onCanvasClick}
              className="relative mx-auto cursor-grab select-none active:cursor-grabbing"
              style={{
                width: geo.size,
                height: geo.height,
                touchAction: "pan-y",
              }}
            >
              {/* ground glow */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(223,32,39,0.10),transparent)]"
                style={{ width: geo.size, height: geo.size * 0.54 }}
              />

              {/* orbit lines */}
              <svg
                viewBox={`${-geo.size / 2} ${-geo.height / 2} ${geo.size} ${geo.height}`}
                className="pointer-events-none absolute inset-0 h-full w-full"
                style={{ zIndex: 1 }}
              >
                {rings.map((ring, k) => (
                  <path
                    key={ring.cat}
                    ref={(el) => (pathEls.current[k] = el)}
                    fill="none"
                    strokeWidth={ringHighlighted(ring.cat) ? 1.5 : 1}
                    stroke={ringHighlighted(ring.cat) ? "#df2027" : "#d4d4d4"}
                    strokeDasharray={ringHighlighted(ring.cat) ? "0" : "3 5"}
                    style={{
                      opacity: activeCat && activeCat !== ring.cat ? 0.25 : 1,
                      transition: "opacity .3s, stroke .3s",
                    }}
                  />
                ))}
              </svg>

              {/* technologies (positioned by the loop) */}
              {rings.map((ring) =>
                ring.items.map((t) => {
                  const isCurrent = current?.name === t.name;
                  return (
                    <button
                      key={t.name}
                      type="button"
                      ref={(el) => (itemEls.current[t.name] = el)}
                      aria-label={t.name}
                      aria-pressed={selected?.name === t.name}
                      onPointerEnter={(e) =>
                        e.pointerType === "mouse" && setHovered(t)
                      }
                      onPointerLeave={() => setHovered(null)}
                      onFocus={() => setHovered(t)}
                      onBlur={() => setHovered(null)}
                      onClick={() => toggleSelect(t)}
                      className="absolute left-1/2 top-1/2 flex items-center justify-center opacity-0 focus-visible:outline-none"
                      style={{
                        width: geo.tile + hit,
                        height: geo.tile + hit,
                        willChange: "transform, opacity",
                      }}
                    >
                      <span
                        className={`flex items-center justify-center border bg-white transition-[box-shadow,border-color] duration-200 ${
                          geo.compact ? "rounded-xl" : "rounded-2xl"
                        } ${
                          isCurrent
                            ? "border-[#df2027] shadow-[0_0_0_4px_rgba(223,32,39,0.15),0_10px_30px_rgba(0,0,0,0.12)]"
                            : "border-neutral-200 shadow-[0_6px_20px_rgba(0,0,0,0.07)]"
                        }`}
                        style={{ width: geo.tile, height: geo.tile }}
                      >
                        <TechGlyph tech={t} size={geo.glyph} />
                      </span>
                    </button>
                  );
                }),
              )}

              {/* CORE */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ zIndex: 1000 }}
              >
                <motion.span
                  className="absolute -inset-2 rounded-full border border-[#df2027]/25 sm:-inset-3"
                  animate={
                    inView && !reduced
                      ? { scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }
                      : { opacity: 0 }
                  }
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={inView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-full shadow-[0_24px_60px_rgba(223,32,39,0.28)]"
                  style={{ width: geo.core, height: geo.core }}
                >
                  {/* spinning light edge */}
                  <motion.span
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "conic-gradient(from 0deg, rgba(223,32,39,0) 0%, #df2027 40%, rgba(223,32,39,0) 75%)",
                    }}
                    animate={reduced ? {} : { rotate: 360 }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <div
                    className={`absolute flex flex-col items-center justify-center overflow-hidden rounded-full bg-neutral-950 text-center text-white ${
                      geo.compact ? "inset-[2px]" : "inset-[3px]"
                    }`}
                  >
                    <span className="absolute -top-8 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-white/10 blur-2xl" />
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={current?.name || "idle"}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="relative flex flex-col items-center px-2"
                      >
                        {current ? (
                          geo.compact ? (
                            <>
                              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white">
                                <TechGlyph tech={current} size={18} />
                              </span>
                              <span className="mt-1 max-w-[68px] truncate text-[11px] font-semibold leading-tight">
                                {current.name}
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-white">
                                <TechGlyph tech={current} size={20} />
                              </span>
                              <span className="text-base font-semibold leading-tight">
                                {current.name}
                              </span>
                              <span className="mt-0.5 text-xs text-neutral-400">
                                {current.category}
                              </span>
                            </>
                          )
                        ) : (
                          <>
                            <span
                              className={`font-bold tracking-tight ${geo.compact ? "text-base" : "text-xl"}`}
                              style={{
                                fontFamily: "var(--font-jakarta), sans-serif",
                              }}
                            >
                              Atribs
                            </span>
                            <span
                              className={`text-neutral-400 ${geo.compact ? "text-[11px]" : "mt-1 text-xs"}`}
                            >
                              {geo.compact
                                ? `${TECHNOLOGIES.length} tools`
                                : `${TECHNOLOGIES.length} technologies`}
                            </span>
                          </>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Readout: desktop keeps a hint line, phones get a readable card */}
          {geo.compact ? (
            <div
              aria-live="polite"
              className="mt-3 flex min-h-[72px] items-center rounded-2xl bg-neutral-950 p-3.5 text-white"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current?.name || "idle"}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center gap-3"
                >
                  {current ? (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white">
                        <TechGlyph tech={current} size={24} />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-base font-semibold leading-tight">
                          {current.name}
                        </span>
                        <span className="block text-sm text-neutral-400">
                          {current.category} layer
                        </span>
                      </span>
                    </>
                  ) : (
                    <span className="text-sm leading-snug text-neutral-300">
                      Swipe sideways to spin. Tap a technology to pause on it.
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            <p className="mt-2 text-center text-sm text-neutral-400">
              Drag to rotate. Tap a technology to pause on it.
            </p>
          )}
        </div>

        {/* LAYER FILTERS */}
        <div className="grid min-w-0 grid-cols-2 gap-3 lg:col-start-1 lg:row-start-2 lg:self-start">
          {rings.map((ring) => {
            const on = activeCat === ring.cat;
            const extra = ring.items.length - 3;
            return (
              <button
                key={ring.cat}
                type="button"
                aria-pressed={on}
                onClick={() => setActiveCat(on ? null : ring.cat)}
                className={`min-w-0 rounded-2xl border p-3.5 text-left transition-colors sm:p-4 ${
                  on
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-200 bg-white hover:border-neutral-400 active:bg-neutral-50"
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate font-semibold">{ring.cat}</span>
                  <span
                    className={`text-sm tabular-nums ${on ? "text-[#ff6b70]" : "text-[#df2027]"}`}
                  >
                    {ring.items.length}
                  </span>
                </span>
                <span
                  className={`mt-1 block truncate text-sm ${on ? "text-neutral-300" : "text-neutral-500"}`}
                >
                  {ring.items
                    .slice(0, 3)
                    .map((t) => t.name)
                    .join(", ")}{" "}
                  +{extra}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
