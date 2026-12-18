import Link from "next/link";
import { Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";

export default function LightRedMeshFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full font-sans bg-white">
      <div className="relative w-full rounded-t-[2.5rem] sm:rounded-t-[3.5rem] overflow-hidden bg-[#8b0a10] flex flex-col px-8 py-16 sm:px-16 sm:py-20 shadow-[0_-10px_40px_rgba(223,32,39,0.15)] min-h-[700px]">
        <div className="absolute top-0 left-0 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-[#ff4d4d] rounded-full blur-[120px] md:blur-[160px] opacity-[0.85] pointer-events-none transform -translate-x-1/4 -translate-y-1/4 z-0" />
        <div className="absolute bottom-0 left-0 w-[500px] md:w-[700px] h-[500px] md:h-[700px] bg-[#ffcccc] rounded-full blur-[100px] md:blur-[150px] opacity-[0.4] pointer-events-none transform -translate-x-1/3 translate-y-1/4 z-0" />
        <div className="absolute top-1/2 right-0 w-[800px] md:w-[1200px] h-[800px] md:h-[1200px] bg-[#330002] rounded-full blur-[100px] md:blur-[150px] opacity-[0.9] pointer-events-none transform translate-x-1/4 -translate-y-1/2 z-0" />
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay z-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* =========================================================
            TOP SECTION (HEADLINE & CTA)
        ========================================================= */}
        <div className="relative z-10 flex flex-col items-start w-full mb-auto mt-4">
          <h2 className="text-4xl sm:text-5xl md:text-[3.5rem] font-medium text-white tracking-tight leading-[1.1] mb-8">
            Ready to engineer <br className="hidden sm:block" />
            your future?
          </h2>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center bg-white text-[#df2027] font-bold text-sm px-8 py-3.5 rounded-xl hover:bg-neutral-100 transition-colors shadow-lg shadow-black/10"
          >
            Contact us
          </Link>
        </div>

        {/* =========================================================
            BOTTOM SECTION (NEWSLETTER & LINKS)
        ========================================================= */}
        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mt-24 lg:mt-32">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <h4 className="text-white font-semibold text-sm mb-1">
              Newsletter
            </h4>
            <p className="text-white/80 text-sm leading-relaxed mb-4 lg:pr-12">
              We&apos;d love to share our technology insights and enterprise
              solutions with you in our monthly newsletter.
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="bg-white/10 border border-white/20 rounded-xl px-5 py-3 text-sm text-white placeholder:text-white/60 focus:outline-none focus:bg-white/20 transition-colors w-full sm:max-w-[260px]"
              />
              <button
                type="submit"
                className="bg-white/20 border border-white/10 rounded-xl px-7 py-3 text-sm font-medium text-white hover:bg-white/30 transition-colors w-full sm:w-auto"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10 sm:gap-12 lg:pl-8">
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm mb-2">Company</h4>
              <Link
                href="/#about"
                className="text-white/70 text-sm hover:text-white transition-colors w-fit"
              >
                About Us
              </Link>
              <Link
                href="/#technology"
                className="text-white/70 text-sm hover:text-white transition-colors w-fit"
              >
                Technology
              </Link>
              <Link
                href="/#work"
                className="text-white/70 text-sm hover:text-white transition-colors w-fit"
              >
                Our Work
              </Link>
              <Link
                href="/#careers"
                className="text-white/70 text-sm hover:text-white transition-colors w-fit"
              >
                Careers
              </Link>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm mb-2">
                Capabilities
              </h4>
              <Link
                href="/services/government"
                className="text-white/70 text-sm hover:text-white transition-colors w-fit"
              >
                Government
              </Link>
              <Link
                href="/services/fintech"
                className="text-white/70 text-sm hover:text-white transition-colors w-fit"
              >
                Fintech
              </Link>
              <Link
                href="/services/industrial"
                className="text-white/70 text-sm hover:text-white transition-colors w-fit"
              >
                Industrial 4.0
              </Link>
              <Link
                href="/services/enterprise"
                className="text-white/70 text-sm hover:text-white transition-colors w-fit"
              >
                Enterprise
              </Link>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm mb-2">Connect</h4>
              <Link
                href="/#contact"
                className="text-white/70 text-sm hover:text-white transition-colors w-fit"
              >
                Contact Us
              </Link>
              <a
                href="mailto:info@atribs.com"
                className="text-white/70 text-sm hover:text-white transition-colors w-fit"
              >
                Support
              </a>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="mailto:info@atribs.com"
                  aria-label="Mail"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:text-[#df2027] hover:bg-white transition-colors"
                >
                  <Mail size={15} />
                </a>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:text-[#df2027] hover:bg-white transition-colors"
                >
                  <FaLinkedinIn size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================
            COPYRIGHT
        ========================================================= */}
        <div className="relative z-10 w-full flex justify-center mt-12 mb-4 lg:mb-0">
          <p className="text-white/50 text-xs font-medium tracking-wide">
            © {currentYear} Atribs.
          </p>
        </div>

        {/* =========================================================
            MASSIVE WATERMARK TEXT (INCREASED VISIBILITY)
        ========================================================= */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-center pointer-events-none select-none z-0">
          <span className="text-[25vw] font-black text-white/10 leading-[0.75] tracking-tighter">
            ATRIBS
          </span>
        </div>
      </div>
    </footer>
  );
}
