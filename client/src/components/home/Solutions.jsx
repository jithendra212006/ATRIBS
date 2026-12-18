"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowUpRight,
  Bot,
  Cloud,
  Layers,
  ShieldAlert,
  Binary,
  Cpu,
  Boxes,
  Zap,
  Wheat,
  Landmark,
  Radio,
  Workflow,
  Glasses,
  FileSearch,
  Users2,
  Sliders,
  CheckCircle2,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */
const SOLUTIONS = [
  {
    id: "conversational-ai",
    title: "Conversational AI Bots",
    tagline: "Autonomous Agentic Workflows",
    category: "AI & Data",
    icon: Bot,
    overview:
      "Context-aware neural LLM pipelines trained on domain documentation to resolve complex inquiries with zero-hallucination guardrails.",
    features: [
      "Sub-200ms latency voice & text interfaces",
      "Dynamic tool calling & CRM bi-directional sync",
      "On-premise sovereign model hosting",
    ],
  },
  {
    id: "aws-cloud",
    title: "AWS Cloud Management",
    tagline: "Multi-Region Resilience",
    category: "Infrastructure",
    icon: Cloud,
    overview:
      "Terraform-orchestrated multi-region cloud foundations with automated drift detection and proactive failover architecture.",
    features: [
      "Zero-downtime FinOps automation",
      "Kubernetes cluster fleet lifecycle",
    ],
  },
  {
    id: "cybersecurity",
    title: "AI-Based Cybersecurity",
    tagline: "Zero-Trust Threat Shield",
    category: "SecOps",
    icon: ShieldAlert,
    overview:
      "Continuous algorithmic vector analysis detecting malicious behavioral deviations and zero-day intrusion patterns.",
    features: [
      "Automated containment playbooks",
      "FedRAMP & SOC2 compliant auditing",
    ],
  },
  {
    id: "trade-finance-nlp",
    title: "Trade Finance & AI Extraction",
    tagline: "Intelligent OCR & Compliance",
    category: "FinTech",
    icon: FileSearch,
    overview:
      "Vision-language models parsing bills of lading, sanction checks, and letters of credit down to validated structured payloads.",
    features: [
      "99.4% precision on stamps & signatures",
      "Cross-checks against SWIFT rules",
    ],
  },
  {
    id: "unified-workspace",
    title: "Unified Digital Workspace",
    tagline: "Secure Distributed Fabric",
    category: "Enterprise IT",
    icon: Layers,
    overview:
      "Centralized identity and SSO mesh connecting distributed workforces to internal perimeters and application clusters.",
    features: [
      "Biometric WebAuthn hardware keys",
      "Device fleet telemetry verification",
    ],
  },
  {
    id: "blockchain",
    title: "Enterprise Blockchain",
    tagline: "Immutable Audit Trails",
    category: "Decentralized",
    icon: Binary,
    overview:
      "Permissioned Hyperledger and EVM consortium layers establishing provenance verification across supply networks.",
    features: [
      "High-throughput private networks",
      "Gasless transaction settlement",
    ],
  },
  {
    id: "micro-finance",
    title: "Microfinance & Co-op IT",
    tagline: "Core Banking Modernization",
    category: "FinTech",
    icon: Landmark,
    overview:
      "Lightweight core banking engines designed for cooperatives, managing member ledgers, passbooks, and disbursements.",
    features: [
      "Offline-first tablet syncing",
      "Direct account clearing via central rails",
    ],
  },
  {
    id: "energy-automation",
    title: "Energy Controls & Automation",
    tagline: "Autonomous SCADA & Grid Edge",
    category: "Smart Industry",
    icon: Zap,
    overview:
      "PLC telemetry connected to AI controllers to automatically redistribute load during peak regional tariff windows.",
    features: [
      "Real-time HVAC & plant optimization",
      "Carbon intensity telemetry capture",
    ],
  },
  {
    id: "metaverse-ar-vr",
    title: "AR / VR / Web3 Metaverse",
    tagline: "Spatial Enterprise Twins",
    category: "Spatial",
    icon: Glasses,
    overview:
      "1:1 spatial digital twins for field training, architectural walkthroughs, and collaborative 3D hardware reviews.",
    features: [
      "WebXR low-bandwidth streaming",
      "Multi-user spatial audio corridors",
    ],
  },
  {
    id: "industrial-maintenance",
    title: "Industrial Maintenance",
    tagline: "Predictive Equipment Uptime",
    category: "Industry 4.0",
    icon: Cpu,
    overview:
      "Vibration and acoustic sensor streams alerting maintenance teams weeks ahead of mechanical bearing breakdown.",
    features: [
      "Automated spare-part replenishment",
      "Mean-Time-To-Failure prediction",
    ],
  },
  {
    id: "cattle-management",
    title: "Cattle Telemetry & Tracking",
    tagline: "Livestock Biometric Tracking",
    category: "AgriTech",
    icon: Radio,
    overview:
      "LoRaWAN ear tags tracking core temperature and activity to isolate health anomalies before herd outbreaks spread.",
    features: [
      "Sub-GHz multi-kilometer range",
      "Estrus and viral illness prediction",
    ],
  },
  {
    id: "agri-lending",
    title: "Agri Lending Platform",
    tagline: "Satellite Yield Underwriting",
    category: "FinTech",
    icon: Wheat,
    overview:
      "Sentinel satellite NDVI indexes coupled with historical weather models to underwrite regional farm capital.",
    features: [
      "Instant land boundary validation",
      "Parametric insurance auto-triggers",
    ],
  },
  {
    id: "itops-itsm",
    title: "ITOPS & ITSM",
    tagline: "Service Desk Orchestration",
    category: "Operations",
    icon: Workflow,
    overview:
      "Automated routing engines connecting telemetry breaches to runbooks and self-healing cloud actions.",
    features: [
      "Incident triage AI copilot",
      "Automated rollbacks via webhooks",
    ],
  },
  {
    id: "cloud-catalogue",
    title: "Cloud Digital Catalogue",
    tagline: "Pre-Approved Blueprints",
    category: "DevOps",
    icon: Boxes,
    overview:
      "Pre-approved infrastructure blueprints allowing squads to launch compliant staging clusters without gatekeepers.",
    features: [
      "Policy-as-code enforcement",
      "Ephemeral cluster self-destruction",
    ],
  },
  {
    id: "hrms",
    title: "Enterprise HRMS",
    tagline: "Global Workforce Operations",
    category: "Enterprise",
    icon: Users2,
    overview:
      "Multi-currency payroll engine handling automated tax withholding across 40+ national enterprise corridors.",
    features: ["Cross-border tax withholdings", "Single-portal benefits admin"],
  },
  {
    id: "low-code-platform",
    title: "Low-Code / No-Code Platform",
    tagline: "Rapid Internal Tooling",
    category: "Platform",
    icon: Sliders,
    overview:
      "Drag-and-drop workflow canvas connected directly to databases and REST endpoints with strict enterprise permissions.",
    features: [
      "React extension SDK",
      "Git-backed branch versioning",
      "Granular row-level permissions",
    ],
  },
  {
    id: "facility-maintenance",
    title: "Facility & Assets Maintenance",
    tagline: "Physical Estate Auditing",
    category: "Operations",
    icon: Boxes,
    overview:
      "QR/NFC-tagged facility auditing dispatching maintenance squads based on real equipment runtime metrics.",
    features: [
      "Offline mobile field inspection",
      "Contractor SLA resolution timers",
    ],
  },
];

// Mobile rows (every id appears exactly once)
const GROUPS = [
  {
    title: "AI & Security",
    ids: [
      "conversational-ai",
      "cybersecurity",
      "blockchain",
      "metaverse-ar-vr",
    ],
  },
  {
    title: "Cloud, IT & Enterprise",
    ids: [
      "aws-cloud",
      "cloud-catalogue",
      "itops-itsm",
      "unified-workspace",
      "low-code-platform",
      "hrms",
    ],
  },
  {
    title: "Finance",
    ids: ["trade-finance-nlp", "micro-finance", "agri-lending"],
  },
  {
    title: "Industry & Field",
    ids: [
      "energy-automation",
      "industrial-maintenance",
      "cattle-management",
      "facility-maintenance",
    ],
  },
];

// Desktop bento sizes by index: 3 large (2x2) + 2 wide (2x1) + 12 small = 28 cells = 7 full rows
const SIZE_BY_INDEX = { 0: "lg", 3: "wide", 6: "lg", 9: "wide", 12: "lg" };
const SPAN = {
  lg: "col-span-2 row-span-2",
  wide: "col-span-2",
  sm: "",
};

const byId = (id) => SOLUTIONS.find((s) => s.id === id);

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

/* ------------------------------------------------------------------ */
/* CARD                                                                */
/* size: "lg" | "wide" | "sm" (desktop bento) | "rail" (mobile row)    */
/* ------------------------------------------------------------------ */
function Card({ item, size, onSelect, shared }) {
  const Icon = item.icon;
  const big = size === "lg";
  const showOverview = size !== "sm";

  // Cursor spotlight (desktop pointers only; harmless on touch)
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <motion.button
      type="button"
      layoutId={shared ? `card-${item.id}` : undefined}
      onClick={() => onSelect(item)}
      onPointerMove={onMove}
      style={{ borderRadius: 24 }}
      className={`group relative isolate flex h-full w-full flex-col justify-between overflow-hidden border border-neutral-800 bg-neutral-950 p-5 text-left text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#df2027] ${
        big ? "lg:p-7" : ""
      }`}
    >
      {/* spotlight */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(260px circle at var(--x,50%) var(--y,50%), rgba(223,32,39,0.28), transparent 70%)",
        }}
      />
      {/* oversized watermark icon on big cards */}
      {big && (
        <Icon
          aria-hidden
          strokeWidth={1}
          className="pointer-events-none absolute -bottom-8 -right-8 -z-10 h-56 w-56 text-white/[0.04] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-6"
        />
      )}

      <div className="flex items-start justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition-colors group-hover:bg-[#df2027]">
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-neutral-300">
          {item.category}
        </span>
      </div>

      <div>
        <p className="mb-1 text-sm text-[#ff6b70]">{item.tagline}</p>
        <h3
          className={`font-bold leading-snug tracking-tight ${
            big ? "text-2xl lg:text-3xl" : "text-lg"
          }`}
          style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
        >
          {item.title}
        </h3>

        {showOverview && (
          <p
            className={`mt-2 text-sm leading-relaxed text-neutral-400 ${
              big ? "line-clamp-3" : "line-clamp-2"
            }`}
          >
            {item.overview}
          </p>
        )}

        {big && (
          <ul className="mt-4 hidden space-y-1.5 text-sm text-neutral-300 lg:block">
            {item.features.slice(0, 2).map((f) => (
              <li key={f} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#df2027]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/* DETAIL: centered modal (desktop, shared-element) / bottom sheet     */
/* ------------------------------------------------------------------ */
function Detail({ item, onClose, isDesktop }) {
  const Icon = item.icon;

  const content = (
    <>
      <div className="flex items-start justify-between gap-4 p-6 pb-3 sm:p-8 sm:pb-4">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#df2027]">
            <Icon className="h-6 w-6" />
          </span>
          <div>
            <p className="text-sm text-neutral-400">{item.category}</p>
            <h3
              className="text-xl font-bold leading-tight tracking-tight sm:text-2xl"
              style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
            >
              {item.title}
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white hover:text-black"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.12, duration: 0.2 }}
        data-lenis-prevent
        className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-6 pb-6 sm:px-8"
      >
        <p className="font-medium text-[#ff6b70]">{item.tagline}</p>
        <p className="leading-relaxed text-neutral-300">{item.overview}</p>
        <div>
          <h4 className="mb-3 text-sm font-semibold">What you get</h4>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {item.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 text-sm text-neutral-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#df2027]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <div className="border-t border-white/10 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8">
        <a
          href="#contact"
          onClick={onClose}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#df2027] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#b80d15] sm:w-auto sm:ml-auto sm:inline-flex"
        >
          Request a brief
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center lg:items-center lg:p-10">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/70"
      />

      {isDesktop ? (
        <motion.div
          layoutId={`card-${item.id}`}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          style={{ borderRadius: 28 }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className="relative z-10 flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden border border-neutral-800 bg-neutral-950 text-white shadow-2xl"
        >
          {content}
        </motion.div>
      ) : (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 32, stiffness: 320 }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.6 }}
          onDragEnd={(_, info) => {
            if (info.offset.y > 120 || info.velocity.y > 600) onClose();
          }}
          className="relative z-10 flex max-h-[88dvh] w-full flex-col rounded-t-3xl bg-neutral-950 text-white shadow-2xl"
        >
          <div className="flex justify-center pt-3">
            <span className="h-1.5 w-10 rounded-full bg-white/20" />
          </div>
          {content}
        </motion.div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SECTION                                                             */
/* ------------------------------------------------------------------ */
export default function Solutions() {
  const isDesktop = useIsDesktop();
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    document.body.style.overflow = "hidden";
    if (window.__lenis) window.__lenis.stop();
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      if (window.__lenis) window.__lenis.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="solutions" className="relative w-full bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="mb-10 max-w-3xl lg:mb-14">
          <h4 className="mb-3 text-lg font-bold text-[#df2027]">
            Our Solutions
          </h4>
          <h2
            className="text-4xl font-bold leading-tight tracking-[-0.04em] text-neutral-950 sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
          >
            Engineering scalable solutions for{" "}
            <span className="text-[#df2027]">modern enterprise.</span>
          </h2>
        </div>

        {/* DESKTOP: bento mosaic */}
        <div className="hidden auto-rows-[180px] grid-cols-4 gap-4 [grid-auto-flow:dense] lg:grid">
          {SOLUTIONS.map((item, i) => {
            const size = SIZE_BY_INDEX[i] || "sm";
            return (
              <div key={item.id} className={SPAN[size]}>
                <Card item={item} size={size} onSelect={setActive} shared />
              </div>
            );
          })}
        </div>
      </div>

      {/* MOBILE / TABLET: themed rows you swipe yourself */}
      <div className="space-y-10 lg:hidden">
        {GROUPS.map((group) => (
          <div key={group.title}>
            <div className="mb-3 flex items-baseline justify-between px-5 sm:px-8">
              <h3
                className="text-xl font-bold tracking-tight text-neutral-950"
                style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
              >
                {group.title}
              </h3>
              <span className="text-sm text-neutral-500">
                {group.ids.length}
              </span>
            </div>

            <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden">
              {group.ids.map((id) => (
                <div
                  key={id}
                  className="h-[230px] w-[78%] shrink-0 snap-start sm:w-[44%]"
                >
                  <Card item={byId(id)} size="rail" onSelect={setActive} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <Detail
            key={active.id}
            item={active}
            isDesktop={isDesktop}
            onClose={() => setActive(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
