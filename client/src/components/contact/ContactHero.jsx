"use client";

import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";

const BLUSH = "linear-gradient(90deg, #f1e6e0 0%, #f5ede8 55%, #f8f2ed 100%)";

export default function ContactHero() {
  return (
    <section
      id="contact"
      // Added pb-32 and -mb-20 here to pull the footer up and hide the black gap
      className="relative flex w-full flex-col items-center overflow-hidden px-6 pb-32 pt-32 text-center sm:pb-40 -mb-20"
      style={{
        background: BLUSH,
        fontFamily: "var(--font-poppins), sans-serif",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 0%, rgba(223,32,39,0.13), transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(60,25,28,0.16) 1px, transparent 1.2px)",
          backgroundSize: "22px 22px",
          maskImage:
            "radial-gradient(70% 90% at 50% 20%, #000 0%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(70% 90% at 50% 20%, #000 0%, transparent 75%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center"
      >
        {/* red version of the white tab tag */}
        <span
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-white"
          style={{
            background: "linear-gradient(180deg, #ec3b42 0%, #d41c23 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.38), 0 10px 24px -8px rgba(223,32,39,0.65), 0 2px 5px rgba(223,32,39,0.25)",
          }}
        >
          <MessageSquare className="h-3.5 w-3.5" strokeWidth={2.4} />
          Contact us
        </span>

        <h1 className="mt-7 text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-[#1b0f11] sm:text-6xl lg:text-[4.25rem]">
          Let&apos;s build what&apos;s next, together.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6b5a5d] sm:text-lg">
          Whether you need a complete digital transformation or mission-critical
          system integration, our engineering teams are ready to architect the
          solution.
        </p>
      </motion.div>
    </section>
  );
}
