"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Clock, MapPin } from "lucide-react";
import { Globe3D } from "@/components/ui/3d-globe";

const BLUSH = "linear-gradient(90deg, #f1e6e0 0%, #f5ede8 55%, #f8f2ed 100%)";

/* Real ATRIBS offices */
const LOCATIONS = [
  {
    city: "Dubai",
    country: "UAE",
    role: "Global headquarters",
    address: "Economic Group Holdings Bldg, 3rd Floor, Al Rigga",
    lat: 25.2651,
    lng: 55.3199,
    tz: "Asia/Dubai",
    hq: true,
  },
  {
    city: "Chennai",
    country: "India",
    role: "India office",
    address:
      "Platinum Towers, First Floor, #11 Old Trunk Road, Pallavaram – 600043",
    lat: 12.9675,
    lng: 80.1491,
    tz: "Asia/Kolkata",
  },
  {
    city: "Colombo",
    country: "Sri Lanka",
    role: "Sri Lanka office",
    address: "#1227/01, 6th Lane, Rajamalwatta Road, Battaramulla – 10120",
    lat: 6.8993,
    lng: 79.9181,
    tz: "Asia/Colombo",
  },
  {
    city: "Tokyo",
    country: "Japan",
    role: "Japan office",
    address: "CMA Consulting Inc, Kaminoge 4-2-2, Setagaya-ku – 158-0093",
    lat: 35.6075,
    lng: 139.6445,
    tz: "Asia/Tokyo",
  },
  {
    city: "Kuala Lumpur",
    country: "Malaysia",
    role: "Malaysia office",
    address:
      "Omega Stellar (M) Sdn Bhd, #34 3rd Floor, Jln 9/23A Medan Makmur, Setapak – 53200",
    lat: 3.2,
    lng: 101.72,
    tz: "Asia/Kuala_Lumpur",
  },
  {
    city: "Phnom Penh",
    country: "Cambodia",
    role: "Cambodia office",
    address: "Sokha Phnom Penh Hotel & Residence, Chroy Changvar",
    lat: 11.589,
    lng: 104.939,
    tz: "Asia/Phnom_Penh",
  },
  {
    city: "Malé",
    country: "Maldives",
    role: "Maldives office",
    address: "M. Thaangeedhosuge, Ground Floor, Fenfiyaazu Goalhi – 20211",
    lat: 4.1755,
    lng: 73.5093,
    tz: "Indian/Maldives",
  },
  {
    city: "Bethlehem",
    country: "United States",
    role: "USA office",
    address:
      "Lehigh Valley Professional Center, 2571 Baglyos Circle, Suite B-32, PA 18020",
    lat: 40.6259,
    lng: -75.3705,
    tz: "America/New_York",
  },
];

const pin = (hq, on) => {
  const top = on || hq ? "#ffffff" : "#ff5a52";
  const bottom = on || hq ? "#ffd9d4" : "#b3141a";
  const fg = on || hq ? "#df2027" : "#ffffff";
  const dot = on || hq ? "#ffffff" : "#df2027";

  const ring = on
    ? "<circle cx='48' cy='48' r='43' fill='none' stroke='#ff2d35' stroke-width='7'/>"
    : "";

  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${top}'/><stop offset='1' stop-color='${bottom}'/></linearGradient></defs><rect width='96' height='96' fill='url(#g)'/>${ring}<path d='M48 20c-11 0-20 8.6-20 19.3C28 54 48 76 48 76s20-22 20-36.7C68 28.6 59 20 48 20z' fill='${fg}'/><circle cx='48' cy='39' r='7.5' fill='${dot}'/></svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const localTime = (tz) =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: tz,
  }).format(new Date());

const SERVICES = [
  "Digital transformation",
  "System integration",
  "New product build",
  "Cloud & DevOps",
  "Something else",
];

const BUDGETS = ["Under $10k", "$10k – $50k", "$50k +", "Not sure yet"];

/* ---------- Animated ribbon ---------- */

const PHRASE = "Send us a message  •  Tell us what you're building  •  ";
const PERIOD = 1000;
const COPIES = 4;

function Ribbon() {
  const reduce = useReducedMotion();
  const d = "M-120,230 C180,40 440,50 720,170 S1240,320 1560,110";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 360"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute left-0 top-0 z-0 w-full"
      style={{ height: "clamp(14rem, 25vw, 24rem)" }}
    >
      <defs>
        <linearGradient id="rb" x1="0" x2="1">
          <stop offset="0" stopColor="#df2027" />
          <stop offset="0.55" stopColor="#ff5a52" />
          <stop offset="1" stopColor="#ffb199" />
        </linearGradient>

        <filter id="soft" x="-10%" y="-40%" width="120%" height="180%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <path
        d={d}
        fill="none"
        stroke="#df2027"
        strokeOpacity="0.35"
        strokeWidth="80"
        strokeLinecap="round"
        filter="url(#soft)"
      />

      <path
        id="ribbon-path"
        d={d}
        fill="none"
        stroke="url(#rb)"
        strokeWidth="76"
        strokeLinecap="round"
      />

      <text
        fill="#fff"
        fontSize="30"
        fontWeight="500"
        fontFamily="var(--font-poppins), sans-serif"
        dy="10"
      >
        <textPath
          href="#ribbon-path"
          startOffset="0"
          textLength={PERIOD * COPIES}
          lengthAdjust="spacing"
        >
          {PHRASE.repeat(COPIES)}

          {!reduce && (
            <animate
              attributeName="startOffset"
              from="0"
              to={-PERIOD}
              dur="28s"
              repeatCount="indefinite"
            />
          )}
        </textPath>
      </text>
    </svg>
  );
}

/* ---------- Office globe panel: original dark background ---------- */

function OfficeGlobe() {
  const [active, setActive] = useState(0);
  const [times, setTimes] = useState({});

  useEffect(() => {
    const tick = () => {
      setTimes(
        Object.fromEntries(
          LOCATIONS.map((location) => [location.city, localTime(location.tz)]),
        ),
      );
    };

    tick();

    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const markers = useMemo(
    () =>
      LOCATIONS.map((location, index) => ({
        lat: location.lat,
        lng: location.lng,
        src: pin(location.hq, index === active),
        label: location.city,
      })),
    [active],
  );

  const pick = (marker) => {
    const index = LOCATIONS.findIndex(
      (location) => location.city === marker?.label,
    );

    if (index >= 0) setActive(index);
  };

  const a = LOCATIONS[active];

  return (
    <div
      id="locations"
      className="relative min-h-[600px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d0809] shadow-[0_40px_90px_-30px_rgba(223,32,39,0.55)] lg:h-full"
    >
      {/* Original red glow on the dark panel */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_70%,rgba(223,32,39,0.22),transparent_70%)]" />

      {/* Globe */}
      <div className="absolute left-1/2 top-[22%] aspect-square w-[125%] -translate-x-1/2">
        <Globe3D
          className="h-full w-full"
          markers={markers}
          config={{
            atmosphereColor: "#ff3b3b",
            atmosphereIntensity: 20,
            bumpScale: 5,
            autoRotateSpeed: 0.3,
          }}
          onMarkerClick={pick}
          onMarkerHover={(marker) => marker && pick(marker)}
        />
      </div>

      {/* Controls and office information */}
      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
        <div>
          <span className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#df2027]/40 bg-[#df2027]/15 px-3.5 py-1.5 text-xs font-medium text-red-100 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff4d4d] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff4d4d]" />
            </span>
            Our offices
          </span>

          <h3 className="mt-4 max-w-xs text-2xl font-semibold leading-tight text-white sm:text-3xl">
            Talk to the team nearest you.
          </h3>

          <ul
            className="pointer-events-auto mt-5 flex flex-wrap gap-2"
            aria-label="Offices"
          >
            {LOCATIONS.map((location, index) => {
              const on = index === active;

              return (
                <li key={location.city}>
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    onMouseEnter={() => setActive(index)}
                    aria-pressed={on}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-[#df2027] ${
                      on
                        ? "border-[#df2027] bg-[#df2027] text-white shadow-[0_8px_20px_-6px_rgba(223,32,39,0.8)]"
                        : "border-white/10 bg-white/5 text-neutral-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {location.city}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <motion.div
          key={a.city}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-auto rounded-2xl border border-white/10 bg-black/50 p-4 backdrop-blur-md"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-white">
                {a.city}, {a.country}
              </p>
              <p className="text-xs text-neutral-400">{a.role}</p>
            </div>

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#df2027]/20">
              <MapPin className="h-4 w-4 text-[#ff4d4d]" />
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-neutral-300">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-neutral-500" />
              {times[a.city] ?? "--"} local · {a.address}
            </span>

            <a
              href={`mailto:sales@atribs.com?subject=${encodeURIComponent(
                "Hello " + a.city,
              )}`}
              className="inline-flex items-center gap-1 font-medium text-white hover:text-[#ff4d4d]"
            >
              Email this office
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- Contact form ---------- */

const line =
  "inline-block border-0 border-b-2 border-stone-900/15 bg-transparent px-1 pb-0.5 align-baseline font-semibold text-stone-900 outline-none transition placeholder:font-normal placeholder:text-stone-900/30 focus:border-[#df2027]";

function FormCard() {
  const [services, setServices] = useState([]);
  const [budget, setBudget] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const toggle = (service) =>
    setServices((previous) =>
      previous.includes(service)
        ? previous.filter((item) => item !== service)
        : [...previous, service],
    );

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);

    const data = {
      ...Object.fromEntries(new FormData(e.currentTarget)),
      services,
      budget,
    };

    // TODO: Connect this data to your API route or email service.
    console.log("contact form", data);

    await new Promise((resolve) => setTimeout(resolve, 700));

    setBusy(false);
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative overflow-hidden rounded-[2rem] border border-white bg-white/90 p-7 shadow-[0_40px_90px_-30px_rgba(223,32,39,0.55)] backdrop-blur-xl sm:p-10"
    >
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#cf1920] via-[#ff4a50] to-[#ffb199]" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#ff4a50] to-[#cf1920] px-4 py-1.5 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(223,32,39,0.8)]">
          Send us a message
        </span>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500">
          <Clock className="h-3.5 w-3.5 text-[#df2027]" />
          We reply within ~2 hours
        </span>
      </div>

      <p className="mt-8 text-xl font-medium leading-[2.2] text-stone-900/80 sm:text-2xl sm:leading-[2.2]">
        Hi Atribs, I&apos;m{" "}
        <input
          name="name"
          required
          placeholder="your name"
          aria-label="Your name"
          className={`${line} w-40 sm:w-48`}
        />{" "}
        and you can reach me at{" "}
        <input
          name="email"
          type="email"
          required
          placeholder="you@company.com"
          aria-label="Your email"
          className={`${line} w-56 sm:w-64`}
        />
        .
      </p>

      <fieldset className="mt-7">
        <legend className="mb-3 text-sm font-medium text-stone-600">
          I&apos;d like help with
        </legend>

        <div className="flex flex-wrap gap-2">
          {SERVICES.map((service) => {
            const on = services.includes(service);

            return (
              <button
                type="button"
                key={service}
                onClick={() => toggle(service)}
                aria-pressed={on}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-[#df2027] ${
                  on
                    ? "border-[#df2027] bg-[#df2027] text-white shadow-[0_8px_20px_-8px_rgba(223,32,39,0.9)]"
                    : "border-stone-900/15 bg-white text-stone-700 hover:border-stone-900/40"
                }`}
              >
                {on && <Check className="h-3.5 w-3.5" />}
                {service}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-medium text-stone-600">
          Our rough budget
        </legend>

        <div className="flex flex-wrap gap-2">
          {BUDGETS.map((item) => {
            const on = budget === item;

            return (
              <button
                type="button"
                key={item}
                onClick={() => setBudget(item)}
                aria-pressed={on}
                className={`rounded-full border px-4 py-2 text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-[#114B5F] ${
                  on
                    ? "border-[#114B5F] bg-[#114B5F] text-white"
                    : "border-stone-900/15 bg-white text-stone-700 hover:border-stone-900/40"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="mt-7 block text-sm font-medium text-stone-600">
        Here&apos;s the plan
        <textarea
          name="message"
          required
          rows={4}
          placeholder="What are you building, and what's getting in the way?"
          className="mt-3 w-full resize-none rounded-2xl border border-stone-200 bg-white px-5 py-4 text-sm font-normal text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-[#df2027] focus:ring-4 focus:ring-[#df2027]/10"
        />
      </label>

      <button
        type="submit"
        disabled={busy || sent}
        className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-[#ef3d43] to-[#cf1920] px-8 py-4 text-base font-semibold text-white shadow-[0_14px_30px_-10px_rgba(223,32,39,0.9)] outline-none transition hover:brightness-110 focus-visible:ring-4 focus-visible:ring-[#df2027]/30 active:scale-[0.99] disabled:opacity-80"
      >
        {sent ? (
          <>
            <Check className="h-4 w-4" />
            Message sent
          </>
        ) : (
          <>
            {busy ? "Sending…" : "Send message"}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>

      <p className="mt-3 text-center text-xs text-stone-500" aria-live="polite">
        {sent
          ? "Thanks! Expect a reply within about 2 hours."
          : "No spam, ever. We only use this to reply."}
      </p>
    </form>
  );
}

/* ---------- Main Contact section ---------- */

export default function Contact() {
  return (
    <section
      id="message"
      className="relative w-full overflow-hidden px-4 pb-24 sm:px-6"
      style={{
        background: BLUSH,
        fontFamily: "var(--font-poppins), sans-serif",
        paddingTop: "clamp(13rem, 24vw, 23rem)",
      }}
    >
      <Ribbon />

      <div className="relative z-10 mx-auto grid max-w-6xl items-stretch gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <FormCard />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <OfficeGlobe />
        </motion.div>
      </div>
    </section>
  );
}
