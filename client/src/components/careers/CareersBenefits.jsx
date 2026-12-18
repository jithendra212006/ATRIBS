"use client";

import { motion } from "framer-motion";
import {
  Globe2,
  TrendingUp,
  Laptop,
  Heart,
  Users,
  User,
  Lightbulb,
  HeartPulse,
  Award,
  Zap,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

/* ============================================================
   BENEFITS DATA FOR ATRIBS
============================================================ */
const BENEFITS = [
  {
    id: "b1",
    title: "Supportive & Inclusive Environment",
    description:
      "Thrive in an ATRIBS team culture that values diverse perspectives, teamwork, and a strong sense of belonging.",
    span: "col-span-1",
    delay: 0.1,
    glow: "linear-gradient(135deg, rgba(223,32,39,0.06) 0%, rgba(223,32,39,0.01) 100%)",
    visual: (
      // Restored the soft red background gradient
      <div className="relative w-full h-full flex items-center justify-center p-6 bg-gradient-to-b from-[#FFF5F5] to-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(223,32,39,0.06),transparent_70%)]" />

        <div className="relative w-full max-w-[200px] h-[160px] flex items-center justify-center z-10">
          {/* Connecting Lines */}
          <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
            <motion.line
              x1="100"
              y1="80"
              x2="40"
              y2="40"
              stroke="#df2027"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
            <motion.line
              x1="100"
              y1="80"
              x2="40"
              y2="120"
              stroke="#10b981"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{
                duration: 2,
                delay: 0.5,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
            <motion.line
              x1="100"
              y1="80"
              x2="160"
              y2="80"
              stroke="#3b82f6"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{
                duration: 2,
                delay: 1,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
          </svg>

          {/* Central Hub */}
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute z-20 w-14 h-14 bg-white rounded-full shadow-lg border border-neutral-100 flex items-center justify-center text-[#df2027]"
          >
            <Users className="w-6 h-6" />
          </motion.div>

          {/* Diverse Satellite Avatars */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20px] left-[20px] z-10 w-10 h-10 bg-red-50 rounded-full border border-red-100 flex items-center justify-center shadow-sm"
          >
            <User className="w-4 h-4 text-red-500" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute bottom-[20px] left-[20px] z-10 w-10 h-10 bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-center shadow-sm"
          >
            <User className="w-4 h-4 text-emerald-500" />
          </motion.div>

          <motion.div
            animate={{ x: [0, 4, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute top-[60px] right-[20px] z-10 w-10 h-10 bg-blue-50 rounded-full border border-blue-100 flex items-center justify-center shadow-sm"
          >
            <User className="w-4 h-4 text-blue-500" />
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    id: "b2",
    title: "Growth & Learning Opportunities",
    description:
      "Accelerate your career with access to technical training, leadership mentoring, and upskilling pathways.",
    span: "col-span-1",
    delay: 0.2,
    glow: "linear-gradient(135deg, rgba(225,29,46,0.05) 0%, rgba(255,140,0,0.04) 100%)",
    visual: (
      // Restored the soft orange background gradient
      <div className="relative w-full h-full flex items-center justify-center p-6 bg-gradient-to-b from-[#FFF9F5] to-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,140,0,0.06),transparent_70%)]" />

        <div className="relative w-full max-w-[180px] flex flex-col items-center justify-end h-28 z-10 border-b-2 border-neutral-200 pb-1 px-4">
          <div className="flex items-end justify-between w-full h-full gap-3">
            {/* Step 1 */}
            <motion.div
              initial={{ height: "30%" }}
              animate={{ height: ["30%", "45%", "30%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-full bg-[#df2027]/20 rounded-t-md"
            />

            {/* Step 2 */}
            <motion.div
              initial={{ height: "60%" }}
              animate={{ height: ["60%", "75%", "60%"] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="w-full bg-[#df2027]/50 rounded-t-md relative flex justify-center"
            />

            {/* Step 3 (Milestone) */}
            <motion.div
              initial={{ height: "90%" }}
              animate={{ height: ["90%", "100%", "90%"] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="w-full bg-gradient-to-t from-[#df2027] to-[#ff4b4b] rounded-t-md relative flex justify-center shadow-[0_0_15px_rgba(223,32,39,0.3)]"
            >
              {/* Floating Badge */}
              <motion.div
                animate={{ y: [10, -5, 10], opacity: [0, 1, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-10 bg-white px-2.5 py-1 rounded-md shadow-md border border-neutral-100 flex items-center gap-1"
              >
                <TrendingUp className="w-3 h-3 text-emerald-600" />
                <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-wider">
                  Grow
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "b3",
    title: "Innovative Work Culture",
    description:
      "Work on cutting-edge tech that solves complex enterprise problems, encouraging creative solutions and ideas.",
    span: "col-span-1",
    delay: 0.3,
    glow: "linear-gradient(135deg, rgba(225,29,46,0.04) 0%, rgba(138,43,226,0.06) 100%)",
    visual: (
      // Restored the soft purple background gradient
      <div className="relative w-full h-full flex items-center justify-center p-6 bg-gradient-to-b from-[#FAF5FF] to-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(138,43,226,0.06),transparent_70%)]" />

        <div className="relative z-10 flex flex-col items-center">
          {/* Orbital dashed ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="w-28 h-28 rounded-full border border-dashed border-purple-300 absolute -top-7 -left-7"
          />

          {/* Central Innovation Node */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              boxShadow: [
                "0 0 0 rgba(168,85,247,0)",
                "0 0 25px rgba(168,85,247,0.3)",
                "0 0 0 rgba(168,85,247,0)",
              ],
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-14 h-14 bg-gradient-to-br from-purple-500 to-[#df2027] rounded-2xl rotate-12 flex items-center justify-center text-white shadow-xl relative z-10"
          >
            <Lightbulb className="w-6 h-6 -rotate-12" />
          </motion.div>

          {/* Emitting Ideas */}
          <motion.div
            animate={{ y: [0, -25], opacity: [0, 1, 0], x: [0, 20] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
            className="absolute -top-4 -right-10 bg-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-md border border-purple-100 text-purple-600"
          >
            Idea
          </motion.div>

          <motion.div
            animate={{ y: [0, -25], opacity: [0, 1, 0], x: [0, -20] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeOut",
              delay: 1.2,
            }}
            className="absolute top-4 -left-14 bg-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-md border border-[#df2027]/20 text-[#df2027]"
          >
            Solution
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    id: "b4",
    title: "Impactful Projects & Clients",
    description:
      "Partner with global industry leaders and government sectors on transformational, high-impact projects.",
    span: "col-span-1",
    delay: 0.4,
    glow: "linear-gradient(135deg, rgba(225,29,46,0.03) 0%, rgba(0,191,255,0.06) 100%)",
    visual: (
      // Restored the soft blue background gradient
      <div className="relative w-full h-full flex items-center justify-center p-6 bg-gradient-to-b from-[#F2F8FF] to-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,191,255,0.06),transparent_70%)]" />

        <div className="relative flex items-center justify-center w-28 h-28">
          {/* Radar Pulses */}
          <motion.div
            animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border border-blue-400"
          />
          <motion.div
            animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeOut",
              delay: 1.25,
            }}
            className="absolute inset-0 rounded-full border border-blue-400"
          />

          {/* Center Globe Node */}
          <div className="w-12 h-12 bg-gradient-to-br from-[#df2027] to-[#0070f3] rounded-full flex items-center justify-center text-white z-10 shadow-[0_0_20px_rgba(0,112,243,0.3)]">
            <Globe2 className="w-6 h-6" />
          </div>

          {/* Connecting Global Client Nodes */}
          <motion.div
            animate={{ scale: [0, 1, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
            className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full shadow-[0_0_8px_red] border-2 border-white"
          />
          <motion.div
            animate={{ scale: [0, 1, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 1.5 }}
            className="absolute bottom-2 left-0 w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981] border-2 border-white"
          />
          <motion.div
            animate={{ scale: [0, 1, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 2.2 }}
            className="absolute top-10 -left-6 w-3 h-3 bg-amber-500 rounded-full shadow-[0_0_8px_#f59e0b] border-2 border-white"
          />
        </div>
      </div>
    ),
  },
  {
    id: "b5",
    title: "Competitive Benefits & Cutting Edge Tools",
    description:
      "Enjoy flexible work arrangements, top-tier performance bonuses, robust wellness support, and the latest premium tech infrastructure.",
    span: "col-span-1 md:col-span-2",
    delay: 0.5,
    glow: "linear-gradient(135deg, rgba(225,29,46,0.06) 0%, rgba(225,29,46,0.01) 100%)",
    visual: (
      // Restored the soft red background gradient
      <div className="relative w-full h-full flex items-center justify-center p-6 bg-gradient-to-b from-[#FFF5F5] to-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(223,32,39,0.08),transparent_80%)]" />

        <div className="grid grid-cols-2 gap-4 w-full max-w-[320px] z-10">
          {/* Benefit 1: Health/Wellness */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-3.5 rounded-2xl border border-neutral-100 shadow-sm flex items-center gap-3 cursor-default transition-all hover:shadow-md"
          >
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div className="flex flex-col gap-1.5 flex-1">
              <div className="h-2 w-full bg-neutral-800 rounded-full" />
              <div className="h-1.5 w-2/3 bg-neutral-400 rounded-full" />
            </div>
          </motion.div>

          {/* Benefit 2: Remote / Tech */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-3.5 rounded-2xl border border-neutral-100 shadow-sm flex items-center gap-3 cursor-default transition-all hover:shadow-md"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Laptop className="w-5 h-5" />
            </div>
            <div className="flex flex-col gap-1.5 flex-1">
              <div className="h-2 w-4/5 bg-neutral-800 rounded-full" />
              <div className="h-1.5 w-full bg-neutral-400 rounded-full" />
            </div>
          </motion.div>

          {/* Benefit 3: Performance/Bonuses */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-3.5 rounded-2xl border border-neutral-100 shadow-sm flex items-center gap-3 cursor-default transition-all hover:shadow-md"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <Award className="w-5 h-5" />
            </div>
            <div className="flex flex-col gap-1.5 flex-1">
              <div className="h-2 w-full bg-neutral-800 rounded-full" />
              <div className="h-1.5 w-1/2 bg-neutral-400 rounded-full" />
            </div>
          </motion.div>

          {/* Benefit 4: Cutting-edge tools */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-3.5 rounded-2xl border border-red-50 shadow-sm flex items-center gap-3 cursor-default transition-all hover:shadow-md ring-1 ring-[#df2027]/10"
          >
            <div className="w-10 h-10 rounded-xl bg-[#df2027] flex items-center justify-center text-white shadow-lg shadow-red-500/20">
              <Zap className="w-5 h-5" />
            </div>
            <div className="flex flex-col gap-1.5 flex-1">
              <div className="h-2 w-4/5 bg-neutral-800 rounded-full" />
              <div className="h-1.5 w-full bg-neutral-400 rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>
    ),
  },
];

/* ============================================================
   STYLING / FONTS
============================================================ */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .benefits-section {
    font-family: 'Plus Jakarta Sans', sans-serif;
    /* Overall Page Background is the Beige color you requested */
    background-color: #F8F6F4; 
    padding: 100px 20px;
    width: 100%;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .bento-container {
    width: 100%;
    max-width: 1200px;
  }

  .bento-card {
    background: #ffffff;
    border-radius: 2.5rem;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 1);
    box-shadow: 0 10px 30px -10px rgba(15, 23, 42, 0.03);
    display: flex;
    flex-direction: column;
    will-change: transform, opacity;
    position: relative;
    transform: translateZ(0);
    -webkit-font-smoothing: antialiased;
    transition: box-shadow 0.5s ease;
  }

  .bento-card:hover {
    box-shadow: 0 30px 60px -15px rgba(223, 32, 39, 0.08), 0 0 0 1px rgba(223, 32, 39, 0.04);
  }

  .visual-area {
    position: relative;
    height: 240px;
    width: 100%;
    overflow: hidden;
    border-bottom: 1px solid rgba(0, 0, 0, 0.02);
    border-top-left-radius: 2.45rem;
    border-top-right-radius: 2.45rem;
    background-size: cover;
  }

  .info-area {
    padding: 32px;
    display: flex;
    flex-direction: column;
    flex: 1;
    background: #ffffff;
    position: relative;
    z-index: 10;
  }

  .card-title {
    font-size: 20px;
    font-weight: 700;
    color: #111827;
    line-height: 1.35;
    letter-spacing: -0.02em;
    margin-bottom: 8px;
  }

  .card-description {
    font-size: 14px;
    font-weight: 500;
    color: #4b5563;
    line-height: 1.55;
    margin: 0;
  }
`;

export default function CareersBenefits() {
  return (
    <section className="benefits-section">
      <style>{styles}</style>

      {/* HEADER */}
      <div className="mb-16 flex flex-col items-center text-center max-w-2xl px-4">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#df2027] font-bold text-sm tracking-widest uppercase mb-4"
        >
          Benefits & Perks
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-extrabold tracking-[-0.04em] text-[#0a0a0a] leading-tight mb-4"
        >
          Why join us
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-base md:text-lg font-medium text-neutral-600 leading-relaxed"
        >
          We believe that taking care of our team is essential to our success.
          That&apos;s why we offer a comprehensive range of perks and benefits.
        </motion.p>
      </div>

      {/* ASYMMETRICAL BENTO GRID */}
      <div className="bento-container grid grid-cols-1 md:grid-cols-3 gap-6">
        {BENEFITS.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: item.delay, ease }}
            className={`bento-card ${item.span}`}
          >
            {/* Visual Panel */}
            <div className="visual-area">
              {item.visual}

              {/* Overlay glow */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.15]"
                style={{ background: item.glow }}
              />
            </div>

            {/* Content Area */}
            <div className="info-area">
              <h3 className="card-title">{item.title}</h3>
              <p className="card-description">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
