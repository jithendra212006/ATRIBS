"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import GradientWaves from "@/components/backgrounds/GradientWaves";

export default function AboutHero() {
  return (
    <section
      /* Added pt-28 lg:pt-32 pb-12 here to clear the navbar naturally, just like the main Hero */
      className="relative min-h-screen w-full flex flex-col items-center justify-center text-center px-6 pt-28 pb-12 lg:pt-32 overflow-hidden select-none bg-white"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      <div className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden flex items-center justify-center">
        <div className="w-full h-full scale-x-[1.45] scale-y-[1.1] origin-center">
          <GradientWaves
            horizonColor="#fecdd3"
            waveColor="#DB5C61"
            crestColor="#BF3F41"
            tilt={1.22}
            zoom={1.1}
            height={2.6}
            waveScale={0.32}
            amplitude={3.4}
            swell={40}
            turbulence={22}
            speed={0.35}
            fogDepth={38}
            brightness={1.05}
            opacity={1.0}
            grain={false}
            mouseInteraction={true}
          />
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-neutral-500">
          The ATRIBS Story
        </p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col items-center"
        >
          {/* Scaled down from text-7xl to lg:text-[4rem] to fit the screen better */}
          <span className="text-4xl sm:text-5xl lg:text-[4rem] font-bold tracking-tight text-neutral-950 leading-none drop-shadow-sm">
            Architecting
          </span>

          <span className="text-4xl sm:text-5xl lg:text-[4rem] font-bold text-[#df2027] leading-none tracking-tight drop-shadow-sm">
            Global Systems.
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          /* Tightened top margin from mt-8 to mt-6 */
          className="mt-6 max-w-2xl text-base sm:text-lg lg:text-xl font-normal text-neutral-800 leading-relaxed text-balance px-4"
        >
          We construct high-frequency settlement rails, mission-critical
          government infrastructure, and deterministic IoT fabrics powering
          enterprise intelligence across borders.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          /* Tightened top margin from mt-9 to mt-7 */
          className="mt-7"
        >
          <a
            href="#timeline"
            className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-black text-white text-sm font-semibold tracking-tight shadow-lg shadow-red-500/25 transition-all duration-300 hover:bg-[#b80d15] hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>Explore Our Journey</span>
            <ArrowRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          /* Tightened top margin from mt-6 to mt-5 */
          className="mt-5 flex items-center gap-4 text-[12px] font-medium text-neutral-500"
        >
          <span>2004 — Present</span>
          <span>•</span>
          <span>Enterprise Scale</span>
          <span>•</span>
          <span>Global Delivery</span>
        </motion.div>
      </div>
    </section>
  );
}
