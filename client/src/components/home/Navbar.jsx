"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

function RollText({ children }) {
  return (
    <span className="relative block h-[1.25em] overflow-hidden leading-[1.25em]">
      <span className="block text-white/60 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span className="absolute left-0 top-full block text-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
        {children}
      </span>
    </span>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);

  const pathname = usePathname();
  const router = useRouter();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.3,
  });

  const activeHref = NAV_LINKS.find(
    (l) => !l.href.includes("#") && l.href === pathname,
  )?.href;

  const handleNavClick = (e, href) => {
    if (href.includes("#")) {
      const targetId = href.split("#")[1];

      if (pathname === "/") {
        e.preventDefault();
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          if (window.__lenis) {
            window.__lenis.scrollTo(targetElement, {
              offset: -60,
              duration: 2.2,
              easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            });
          } else {
            targetElement.scrollIntoView({ behavior: "smooth" });
          }
        }
      } else {
        e.preventDefault();
        router.push(href);
      }
    }
    setIsOpen(false);
  };

  // cursor spotlight inside the tab
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const dotTarget = hovered ?? activeHref;

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 flex justify-center"
    >
      <motion.nav
        onMouseMove={handleMouseMove}
        animate={{ maxWidth: scrolled ? 760 : 896 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto relative flex w-full items-center justify-between rounded-b-[24px] bg-black px-6 py-2 transition-shadow duration-300 ${
          scrolled ? "shadow-[0_16px_36px_rgba(0,0,0,0.5)]" : ""
        }`}
      >
        {/* curved corners that melt the tab into the page */}
        <svg
          className="pointer-events-none absolute -left-[24px] top-0 h-[24px] w-[24px] fill-black"
          viewBox="0 0 24 24"
        >
          <path d="M0,0 C13.255,0 24,10.745 24,24 L24,0 Z" />
        </svg>
        <svg
          className="pointer-events-none absolute -right-[24px] top-0 h-[24px] w-[24px] fill-black"
          viewBox="0 0 24 24"
        >
          <path d="M24,0 C10.745,0 0,10.745 0,24 L0,0 Z" />
        </svg>

        {/* spotlight that follows the cursor + scroll progress */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-b-[24px]">
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-300 [nav:hover_&]:opacity-100"
            style={{
              background:
                "radial-gradient(140px circle at var(--x, 50%) var(--y, 0px), rgba(255,255,255,0.14), transparent 70%)",
            }}
          />
          <motion.div
            style={{ scaleX: progress }}
            className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-white/0 via-white to-white/60"
          />
        </div>

        <Link href="/" className="relative flex items-center">
          <Image
            src="/logo3.png"
            alt="ATRIBS Logo"
            width={200}
            height={60}
            className="h-auto w-32 object-contain sm:w-36"
            priority
          />
        </Link>

        <ul
          className="relative hidden items-center gap-7 md:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="relative">
              <Link
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                onMouseEnter={() => setHovered(link.href)}
                className="group block py-1 text-[13px] font-medium"
              >
                <RollText>{link.label}</RollText>
              </Link>

              {/* glowing dot that slides between links */}
              {dotTarget === link.href && (
                <motion.span
                  layoutId="nav-dot"
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.8)]"
                />
              )}
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          onClick={(e) => handleNavClick(e, "/#contact")}
          className="relative hidden shrink-0 md:inline-flex"
        >
          <InteractiveHoverButton text="Get in Touch" />
        </Link>

        <button
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="relative flex h-8 w-8 items-center justify-center rounded-full text-white md:hidden"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0 round 24px)", opacity: 0 }}
            animate={{ clipPath: "inset(0 0 0% 0 round 24px)", opacity: 1 }}
            exit={{ clipPath: "inset(0 0 100% 0 round 24px)", opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto absolute left-4 right-4 top-[56px] z-40 mx-auto max-w-3xl rounded-[24px] bg-black p-5 shadow-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.05, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-baseline gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <span className="text-[11px] text-white/30">0{i + 1}</span>
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            {/* Mobile CTA uses Link and custom click handler now */}
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "/#contact")}
              className="mt-3 flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-[14px] font-semibold text-black"
            >
              Get in Touch
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
