"use client";

import { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";

const LOCATIONS = [
  {
    city: "Chennai",
    country: "India",
    role: "India office",
    address:
      "#Platinum Towers, First Floor, #11, Old Trunk Road, Pallavaram, Chennai – 600043, Tamilnadu, India",
    lat: 12.97,
    lng: 80.14,
    tz: "Asia/Kolkata",
  },
  {
    city: "Battaramulla",
    country: "Sri Lanka",
    role: "Sri Lanka office",
    address:
      "#No : 1227/01, 6th Lane, Rajamalwatta Road, Battaramulla, 10120, Sri Lanka",
    lat: 6.9,
    lng: 79.92,
    tz: "Asia/Colombo",
  },
  {
    city: "Tokyo",
    country: "Japan",
    role: "Japan office",
    address:
      "#CMA Consulting Inc, Kaminoge 4-2-2, Setagaya-ku, Tokyo 158-0093, Japan",
    lat: 35.68,
    lng: 139.69,
    tz: "Asia/Tokyo",
  },
  {
    city: "Kuala Lumpur",
    country: "Malaysia",
    role: "Malaysia office",
    address:
      "#Omega stellar(m) sdn bhd, #34 3rd floor, jln 9/23a Medan makmur, Setapak - 53200, Kuala Lumpur, Malaysia",
    lat: 3.14,
    lng: 101.69,
    tz: "Asia/Kuala_Lumpur",
  },
  {
    city: "Phnom Penh",
    country: "Cambodia",
    role: "Cambodia office",
    address:
      "#Sokha Phnom Penh Hotel & Residence, KeoChenda, Phum 1, Sangkat Chroy Changvar, Khan Chroy Changvar, Phnom Penh, Cambodia",
    lat: 11.56,
    lng: 104.93,
    tz: "Asia/Phnom_Penh",
  },
  {
    city: "Malé",
    country: "Maldives",
    role: "Maldives office",
    address:
      "#M. Thaangeedhosuge, Ground Floor, Fenfiyaazu Goalhi, Male - 20211, Maldives",
    lat: 4.17,
    lng: 73.51,
    tz: "Indian/Maldives",
  },
  {
    city: "Bethlehem",
    country: "United States",
    role: "United States office",
    address:
      "#Lehigh Valley Professional Center, 2571 Baglyos Circle, Suite B-32, Bethlehem, PA 18020.",
    lat: 40.63,
    lng: -75.37,
    tz: "America/New_York",
  },
  {
    city: "United Arab Emirates",
    country: "UAE",
    role: "UAE location · approximate marker",
    address: "Street address not provided",
    lat: 24.0,
    lng: 54.0,
    tz: "Asia/Dubai",
  },
];

// Calculate the rotation needed to face a selected location.
const toAngles = (lat, lng) => ({
  phi: Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2),
  theta: (lat * Math.PI) / 180,
});

function getLocalTime(timeZone) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone,
  }).format(new Date());
}

export default function ContactGlobe() {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef(null);

  const phi = useRef(0);
  const theta = useRef(0.3);
  const target = useRef(null);

  const dragging = useRef(false);
  const lastPosition = useRef({ x: 0, y: 0 });

  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [times, setTimes] = useState({});

  // Update local times every 30 seconds.
  useEffect(() => {
    const updateTimes = () => {
      const nextTimes = Object.fromEntries(
        LOCATIONS.map((location) => [location.city, getLocalTime(location.tz)]),
      );

      setTimes(nextTimes);
    };

    updateTimes();

    const intervalId = setInterval(updateTimes, 30000);

    return () => clearInterval(intervalId);
  }, []);

  // Smoothly rotate toward the selected location.
  useEffect(() => {
    const location = LOCATIONS[active];
    target.current = toAngles(location.lat, location.lng);
  }, [active]);

  // Create and manage the Cobe globe.
  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    let width = canvas.offsetWidth || 500;

    const updateWidth = () => {
      width = canvas.offsetWidth || 500;
    };

    window.addEventListener("resize", updateWidth);

    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      width: width * 2,
      height: width * 2,
      phi: phi.current,
      theta: theta.current,
      dark: 0,
      diffuse: 1.25,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [1, 0.95, 0.94],
      markerColor: [0.875, 0.125, 0.153],
      glowColor: [1, 0.86, 0.84],

      markers: LOCATIONS.map((location) => ({
        location: [location.lat, location.lng],
        size: location.country === "India" ? 0.1 : 0.075,
      })),

      onRender: (state) => {
        if (!dragging.current) {
          const next = target.current;

          if (next) {
            // Take the shortest path around the globe.
            let delta = next.phi - phi.current;

            delta = Math.atan2(Math.sin(delta), Math.cos(delta));

            phi.current += delta * 0.06;

            theta.current += (next.theta * 0.6 + 0.12 - theta.current) * 0.06;
          } else if (!reduceMotion) {
            phi.current += 0.003;
          }
        }

        state.phi = phi.current;
        state.theta = theta.current;
        state.width = width * 2;
        state.height = width * 2;
      },
    });

    const readyTimeout = setTimeout(() => setReady(true), 80);

    return () => {
      clearTimeout(readyTimeout);
      globe.destroy();
      window.removeEventListener("resize", updateWidth);
    };
  }, [reduceMotion]);

  // Mouse and touch dragging.
  const handlePointerDown = (event) => {
    dragging.current = true;
    target.current = null;

    lastPosition.current = {
      x: event.clientX,
      y: event.clientY,
    };

    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragging.current) return;

    phi.current += (event.clientX - lastPosition.current.x) / 200;

    theta.current = Math.max(
      -0.6,
      Math.min(
        0.9,
        theta.current + (event.clientY - lastPosition.current.y) / 400,
      ),
    );

    lastPosition.current = {
      x: event.clientX,
      y: event.clientY,
    };
  };

  const handlePointerUp = () => {
    dragging.current = false;
  };

  const selectLocation = (index) => {
    setActive(index);
    target.current = toAngles(LOCATIONS[index].lat, LOCATIONS[index].lng);
  };

  const activeLocation = LOCATIONS[active];

  return (
    <>
      {/* Locations and interactive globe */}
      <section
        id="locations"
        className="relative w-full overflow-hidden bg-[#fbf1ee] px-6 py-24 lg:px-16"
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        <div className="pointer-events-none absolute right-0 top-1/3 h-[30rem] w-[30rem] translate-x-1/3 rounded-full bg-[#df2027] opacity-[0.10] blur-[140px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          {/* Office list */}
          <div className="lg:col-span-5">
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-5xl">
              Wherever you are,
              <br />
              we&apos;re a few hours away.
            </h2>

            <p className="mt-4 max-w-md text-stone-600">
              Pick a location to smoothly rotate the globe there, or drag it to
              explore.
            </p>

            <ul className="mt-8 flex flex-col gap-2.5">
              {LOCATIONS.map((location, index) => {
                const selected = index === active;

                return (
                  <li key={`${location.city}-${location.country}`}>
                    <button
                      type="button"
                      onClick={() => selectLocation(index)}
                      aria-pressed={selected}
                      className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left outline-none transition focus-visible:ring-2 focus-visible:ring-[#df2027]/50 ${
                        selected
                          ? "border-[#df2027]/30 bg-white shadow-[0_14px_36px_-16px_rgba(223,32,39,0.55)]"
                          : "border-transparent bg-white/50 hover:bg-white/80"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                            selected
                              ? "bg-[#df2027] ring-4 ring-[#df2027]/20"
                              : "bg-stone-300"
                          }`}
                        />

                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-stone-900">
                            {location.city}, {location.country}
                          </span>

                          <span className="block text-xs text-stone-500">
                            {location.role}
                          </span>
                        </span>
                      </span>

                      <span className="shrink-0 text-xs font-medium tabular-nums text-stone-500">
                        {times[location.city] ?? ""}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[560px] lg:col-span-7"
          >
            <div className="pointer-events-none absolute inset-[6%] rounded-full bg-[#df2027] opacity-25 blur-[70px]" />

            <div className="relative aspect-square w-full">
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                aria-label={`Interactive globe. Selected: ${activeLocation.city}, ${activeLocation.country}`}
                className={`h-full w-full cursor-grab touch-none transition-opacity duration-1000 active:cursor-grabbing ${
                  ready ? "opacity-100" : "opacity-0"
                }`}
                style={{ contain: "layout paint size" }}
              />
            </div>

            {/* Selected location details */}
            <div className="absolute inset-x-4 bottom-0 mx-auto flex max-w-sm items-start gap-3 rounded-2xl border border-white bg-white/90 px-4 py-3 shadow-[0_20px_50px_-20px_rgba(223,32,39,0.5)] backdrop-blur-md">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#df2027]/10">
                <MapPin className="h-4 w-4 text-[#df2027]" />
              </span>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-stone-900">
                  {activeLocation.city}, {activeLocation.country}
                </p>

                <p className="mt-0.5 text-xs text-stone-500">
                  {activeLocation.role} · {times[activeLocation.city] ?? "--"}{" "}
                  local
                </p>

                <p className="mt-2 text-xs leading-relaxed text-stone-600">
                  {activeLocation.address}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact strip */}
      <section
        id="reach"
        className="w-full bg-[#fbf1ee] px-6 pb-28 lg:px-16"
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
          <a
            href="mailto:hello@atribs.com"
            className="group flex items-center gap-4 rounded-2xl border border-white bg-white/70 p-5 outline-none transition hover:bg-white hover:shadow-[0_14px_36px_-16px_rgba(223,32,39,0.5)] focus-visible:ring-2 focus-visible:ring-[#df2027]/50"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#df2027] text-white">
              <Mail className="h-4 w-4" />
            </span>

            <span className="min-w-0">
              <span className="block text-xs font-medium text-stone-500">
                Email
              </span>

              <span className="block text-sm font-semibold text-stone-900">
                hello@atribs.com
              </span>
            </span>
          </a>

          <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/70 p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#df2027] text-white">
              <MapPin className="h-4 w-4" />
            </span>

            <span className="min-w-0">
              <span className="block text-xs font-medium text-stone-500">
                Locations
              </span>

              <span className="block text-sm font-semibold text-stone-900">
                8 locations across the world
              </span>
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
