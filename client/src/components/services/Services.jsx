"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Landmark,
  Cpu,
  Factory,
  Briefcase,
  Tractor,
} from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const ease = [0.22, 1, 0.36, 1];

/* ============================================================
   SERVICES DATA
============================================================ */
const SERVICES = [
  {
    number: "01",
    title: "Government",
    description:
      "Empowering public sectors with secure, scalable, and transparent digital infrastructure for mission-critical operations.",
    tags: ["E-Governance", "Security", "Public Infrastructure"],
    icon: Landmark,
    image: "/services/government.jpg",
    color: "from-teal-500/20 to-teal-900/20",
  },
  {
    number: "02",
    title: "Fintech",
    description:
      "Next-generation financial technology solutions enabling high-frequency settlement rails and seamless digital banking.",
    tags: ["Blockchain", "Payments", "Compliance"],
    icon: Cpu,
    image: "/services/fintech.jpg",
    color: "from-red-500/20 to-red-900/20",
  },
  {
    number: "03",
    title: "Industrial 4.0",
    description:
      "Smart manufacturing, IoT integration, and deterministic fabrics automating complex industrial workflows.",
    tags: ["IoT", "Automation", "Smart Factories"],
    icon: Factory,
    image: "/services/industrial.jpg",
    color: "from-gray-500/20 to-gray-900/20",
  },
  {
    number: "04",
    title: "Enterprises & MSME",
    description:
      "Scalable digital transformation architectures designed to accelerate growth and optimize resources for businesses of all sizes.",
    tags: ["Cloud Migration", "ERP", "Digital Strategy"],
    icon: Briefcase,
    image: "/services/enterprise.jpg",
    color: "from-orange-500/20 to-orange-900/20",
  },
  {
    number: "05",
    title: "Agriculture",
    description:
      "Agri-tech solutions driving sustainable farming, supply chain tracking, and data-driven yield optimization.",
    tags: ["Agri-Tech", "Supply Chain", "Sustainability"],
    icon: Tractor,
    image: "/services/agriculture.jpg",
    color: "from-blue-500/20 to-blue-900/20",
  },
];

/* ============================================================
   HELPERS
============================================================ */
const pill = `
  border border-black/[0.08] bg-white/70
  shadow-[inset_0_1px_0_rgba(255,255,255,1)]
  dark:border-white/[0.12] dark:bg-white/[0.06]
  dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]
`;

const SHOT_FIT = "object-cover object-center";

/* ============================================================
   SERVICE CARD
============================================================ */
function ServiceCard({ service, index, total, progress, stacked }) {
  const flipped = index % 2 === 1;
  const isLast = index === total - 1;

  const scale = useTransform(
    progress,
    [index / total, (index + 1) / total],
    [1, isLast ? 1 : 0.94],
  );

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateY = useSpring(tiltX, { stiffness: 120, damping: 18 });
  const rotateX = useSpring(tiltY, { stiffness: 120, damping: 18 });

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    tiltX.set(((e.clientX - rect.left) / rect.width - 0.5) * 10);
    tiltY.set(-((e.clientY - rect.top) / rect.height - 0.5) * 8);
  };

  const onLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease }}
      style={{
        top: 120 + index * 16,
        scale: stacked ? scale : 1,
        transformOrigin: "top center",
        willChange: "transform", // Hardware acceleration for the stack
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-black/[0.08]
        bg-gradient-to-br
        from-white
        to-[#f8f9fa]
        shadow-[0_30px_80px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,1)]
        sm:rounded-[34px]
        lg:sticky
        dark:border-white/[0.1]
        dark:from-[#121212]
        dark:to-[#0a0a0a]
        dark:shadow-[0_30px_80px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.12)]
      "
    >
      <div className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent dark:via-white/20" />

      <span
        aria-hidden
        className={`
          pointer-events-none
          absolute
          -bottom-10
          select-none
          text-[13rem]
          font-semibold
          leading-none
          tracking-[-0.08em]
          text-transparent
          [-webkit-text-stroke:1px_rgba(0,0,0,0.04)]
          dark:[-webkit-text-stroke:1px_rgba(255,255,255,0.04)]
          ${flipped ? "right-4" : "left-4"}
          hidden lg:block
        `}
      >
        {service.number}
      </span>

      <div className="relative grid lg:min-h-[500px] lg:grid-cols-[0.85fr_1.15fr]">
        <div
          className={`
            relative
            z-10
            flex
            flex-col
            justify-between
            gap-12
            p-7
            sm:p-10
            lg:p-12
            ${flipped ? "lg:order-2" : ""}
          `}
        >
          <div className="flex items-center justify-between">
            <span
              className={`${pill} rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#df2027] dark:text-[#ff4d54]`}
            >
              Sector {service.number}
            </span>
          </div>

          <div>
            <h3 className="text-3xl font-bold leading-[1.05] tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              {service.title}
            </h3>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {service.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className={`${pill} rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-neutral-700 dark:text-neutral-300`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              className="
                group/btn
                mt-10
                inline-flex
                items-center
                gap-3
                rounded-full
                bg-[#df2027]
                py-2.5
                pl-6
                pr-2.5
                text-[12px]
                font-semibold
                text-white
                transition-transform
                duration-300
                hover:-translate-y-0.5
                hover:bg-[#b80d15]
              "
            >
              Explore Capability
              <span
                className="
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  rounded-full
                  bg-white/20
                  text-white
                  transition-transform
                  duration-300
                  group-hover/btn:rotate-45
                "
              >
                <ArrowUpRight size={16} strokeWidth={2.5} />
              </span>
            </button>
          </div>
        </div>

        <div
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          style={{ perspective: 1200 }}
          className={`
            relative
            flex
            items-center
            justify-center
            overflow-hidden
            p-5
            sm:p-10
            ${flipped ? "lg:order-1" : ""}
          `}
        >
          {/* Replaced radial blur with a standard radial gradient light for performance */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_60%_at_50%_50%,rgba(0,0,0,0.03),transparent)] dark:bg-[radial-gradient(ellipse_65%_60%_at_50%_50%,rgba(255,255,255,0.05),transparent)]" />

          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
              willChange: "transform", // Hardware acceleration for the 3D tilt
            }}
            className="
              relative
              block
              w-full
              max-w-[560px]
              overflow-hidden
              rounded-[24px]
              border
              border-black/[0.08]
              bg-white
              shadow-[0_20px_50px_rgba(0,0,0,0.1)]
              dark:border-white/[0.1]
              dark:bg-[#1a1a1a]
              dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]
            "
          >
            <div className="group relative aspect-[16/11] w-full overflow-hidden bg-neutral-900">
              {/* Removed mix-blend-overlay to fix lag. Kept standard opacity */}
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full ${SHOT_FIT} opacity-50 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] grayscale`}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-80`}
              />

              <div className="absolute inset-0 flex items-center justify-center">
                {/* Removed backdrop-blur-md to fix lag. Replaced with solid bg-black/40 */}
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-black/40 text-white border border-white/20 shadow-2xl transition-transform duration-500 group-hover:scale-110">
                  <Icon size={48} strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

/* ============================================================
   SERVICES SECTION
============================================================ */
export default function Services() {
  const listRef = useRef(null);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setStacked(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="services-list"
      className={`
        ${jakarta.className}
        relative
        overflow-clip
        bg-white
        px-4
        py-24
        text-neutral-950
        sm:py-32
        dark:bg-[#050505]
        dark:text-white
      `}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_35%_at_50%_0%,rgba(223,32,39,0.04),transparent)] dark:bg-[radial-gradient(ellipse_60%_35%_at_50%_0%,rgba(223,32,39,0.08),transparent)]" />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        <div className="mb-16 flex flex-col items-center text-center mx-auto max-w-3xl md:mb-24">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
            className="mb-4 text-lg font-bold text-[#df2027]"
          >
            Our Services
          </motion.h4>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="text-4xl font-bold leading-tight tracking-[-0.03em] text-neutral-900 sm:text-5xl md:text-[3.5rem]"
          >
            Global Sectors We Empower
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="mt-6 text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400 max-w-2xl mx-auto"
          >
            At ATRIBS, we deliver robust architectures and digital
            transformation strategies across core global sectors to enhance
            engagement and drive meaningful results.
          </motion.p>
        </div>

        <div ref={listRef} className="flex flex-col gap-6 sm:gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
              total={SERVICES.length}
              progress={scrollYProgress}
              stacked={stacked}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="mt-16 flex flex-col items-center justify-between gap-6 rounded-[24px] border border-neutral-100 bg-neutral-50 p-8 sm:mt-24 sm:flex-row sm:px-10 dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div>
            <h4 className="text-xl font-bold text-neutral-900 dark:text-white">
              Ready to transform your operations?
            </h4>
            <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
              Partner with ATRIBS to build resilient infrastructure.
            </p>
          </div>

          <a
            href="/contact"
            className="
              group
              flex
              items-center
              gap-3
              rounded-full
              bg-black
              px-7
              py-3.5
              text-[13px]
              font-semibold
              text-white
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-[#df2027]
              hover:shadow-lg
              hover:shadow-red-500/25
              dark:bg-white
              dark:text-black
              dark:hover:bg-[#df2027]
              dark:hover:text-white
            "
          >
            Schedule a Consultation
            <ArrowUpRight
              size={16}
              strokeWidth={2}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
