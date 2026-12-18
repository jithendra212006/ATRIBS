"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Added unique vibrant gradients back to the data array for the background blobs
const TEAM = [
  {
    name: "Sriram H",
    role: "Founder & Chief Strategist",
    photo: "/Team/logo2.png",
    glow: "linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)",
  },
  {
    name: "Mir Althaf Hussain",
    role: "Founder",
    photo: "/Team/logo1.png",
    glow: "linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)",
  },
  {
    name: "Dr. Ganesh Acharya",
    role: "Director",
    photo: "/Team/logo3.png",
    glow: "linear-gradient(135deg, #F9D423 0%, #FF4E50 100%)",
  },
  {
    name: "Dr. H.E.M.N Sardar Ali",
    role: "Vice President",
    photo: "/Team/logo4.png",
    glow: "linear-gradient(135deg, #B224EF 0%, #7579FF 100%)",
  },
  {
    name: "Murugavel Bala",
    role: "Chief Business Officer",
    photo: "/Team/logo5.png",
    glow: "linear-gradient(135deg, #11998E 0%, #38EF7D 100%)",
  },
  {
    name: "Balaganesan K",
    role: "Director - Business Automation",
    photo: "/Team/logo6.png",
    glow: "linear-gradient(135deg, #FF0844 0%, #FFB199 100%)",
  },
  {
    name: "Bala Sundarasamy",
    role: "Technical Advisor",
    photo: "/Team/logo7.png",
    glow: "linear-gradient(135deg, #8E2DE2 0%, #4A00E0 100%)",
  },
  {
    name: "Shafee B",
    role: "Head HR & Operations",
    photo: "/Team/logo8.png",
    glow: "linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)",
  },
  {
    name: "Dhanasekara Pandian",
    role: "Sr. Executive Admin",
    photo: "/Team/logo9.png",
    glow: "linear-gradient(135deg, #43E97B 0%, #38F9D7 100%)",
  },
].map((m, i) => ({
  linkedin: "#",
  ...m,
  id: `ATB-${String(i + 1).padStart(3, "0")}`,
}));

const LinkedIn = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    width="20"
    height="20"
    aria-hidden="true"
  >
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.8v1.6h.05c.53-1 1.84-2.05 3.8-2.05 4.06 0 4.8 2.67 4.8 6.14v5.81h-4v-5.15c0-1.23-.02-2.8-1.71-2.8-1.71 0-1.97 1.34-1.97 2.72v5.23h-4V9.75Z" />
  </svg>
);

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap');

  .team-section {
  font-family: 'Outfit', sans-serif;
  background: radial-gradient(circle at 50% -20%, #fffafa 0%, #ffffff 100%);
  padding: 120px 0 60px;
  margin: 0;
  width: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
}

  .header-container {
    text-align: center;
    margin-bottom: 70px;
    position: relative;
    z-index: 20;
  }

  .section-eyebrow {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #e11d2e; /* Brand Red */
    margin-bottom: 16px;
    display: inline-block;
    padding: 6px 16px;
    background: rgba(225, 29, 46, 0.08);
    border-radius: 100px;
  }

  .section-title {
    font-size: clamp(36px, 5vw, 52px);
    font-weight: 700;
    color: #0a0a0a;
    margin: 0;
    letter-spacing: -0.03em;
  }

  .carousel-viewport {
    position: relative;
    width: 100%;
    height: 520px;
    display: flex;
    justify-content: center;
    align-items: center;
    perspective: 1000px;
  }

  .spatial-card {
    position: absolute;
    width: 340px;
    height: 480px;
    border-radius: 32px;
    cursor: pointer;
    overflow: hidden;
    user-select: none;
    -webkit-user-drag: none;
    will-change: transform, opacity, box-shadow;
    /* Soft mesh background */
    background: linear-gradient(135deg, #f6f8fb 0%, #e9ecef 100%);
    border: 1px solid rgba(255, 255, 255, 0.6);
    /* Hardware acceleration to fix blurriness during scale */
    transform: translateZ(0);
    -webkit-font-smoothing: antialiased;
  }

  /* Deep red ambient glow behind the active card */
  .spatial-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 50% 0%, rgba(225, 29, 46, 0.15), transparent 70%);
    opacity: 0;
    transition: opacity 0.5s ease;
  }
  
  .spatial-card.is-active::before {
    opacity: 1;
  }

  .card-img-wrapper {
    position: absolute;
    inset: 0;
    border-radius: 32px;
    overflow: hidden;
    z-index: 2;
  }

  /* The colorful blurred shape added behind the transparent PNGs */
  .card-blob {
    position: absolute;
    top: 40%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 240px;
    height: 240px;
    border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
    filter: blur(45px);
    opacity: 0.85;
    z-index: 1;
    transition: transform 0.6s ease, opacity 0.6s ease;
  }

  .spatial-card:hover .card-blob {
    transform: translate(-50%, -50%) scale(1.1) rotate(15deg);
    opacity: 1;
  }

  .card-img {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center; /* GUARANTEES heads are not cut off */
    /* Anti-blur fixes */
    image-rendering: -webkit-optimize-contrast;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    transform: translateZ(0) scale(1);
    transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .spatial-card:hover .card-img {
    transform: translateZ(0) scale(1.05);
  }

  /* Gradient overlay to ensure text is always readable */
  .card-gradient-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 60%;
    background: linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 100%);
    z-index: 3;
    pointer-events: none;
  }

  /* Floating Glassmorphism Panel */
  .glass-panel {
    position: absolute;
    bottom: 16px;
    left: 16px;
    right: 16px;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 1);
    border-radius: 20px;
    padding: 16px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 4;
    box-shadow: 0 10px 30px -10px rgba(0,0,0,0.15);
    transform: translateY(0);
    transition: transform 0.4s ease, box-shadow 0.4s ease;
  }

  .spatial-card:hover .glass-panel {
    transform: translateY(-4px);
    box-shadow: 0 20px 40px -10px rgba(225, 29, 46, 0.2);
  }

  .info-group {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .card-name {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    color: #111;
    letter-spacing: -0.01em;
  }

  .card-role {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    color: #e11d2e; /* Vibrant Red Accent */
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .social-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #f4f5f7;
    color: #666;
    transition: all 0.3s ease;
  }

  .spatial-card:hover .social-btn {
    background: #e11d2e; /* Turns red on hover */
    color: #ffffff;
    transform: scale(1.05) rotate(-5deg);
  }
`;

export default function AdvancedTeamCarousel() {
  const [activeIndex, setActiveIndex] = useState(1);

  const getOffset = (index) => {
    const total = TEAM.length;
    let diff = index - activeIndex;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;
    return diff;
  };

  return (
    <section className="team-section">
      <style>{styles}</style>

      <div className="header-container">
        <span className="section-eyebrow">The Masterminds</span>
        <h2 className="section-title">Meet the team behind ATRIBS</h2>
      </div>

      <div className="carousel-viewport">
        <AnimatePresence initial={false}>
          {TEAM.map((member, index) => {
            const offset = getOffset(index);
            const isVisible = Math.abs(offset) <= 2;

            if (!isVisible) return null;

            const absOffset = Math.abs(offset);
            const isActive = absOffset === 0;

            const xPosition = offset * 240;
            const scaleAmount = 1 - absOffset * 0.12;
            const zIndexValue = 10 - absOffset;

            const opacityValue = isActive ? 1 : absOffset === 1 ? 0.6 : 0.2;

            const shadow = isActive
              ? "0 30px 60px -15px rgba(225, 29, 46, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.8)"
              : "0 10px 20px -5px rgba(0,0,0,0.08), 0 0 0 1px rgba(255, 255, 255, 0.4)";

            return (
              <motion.div
                key={member.id}
                className={`spatial-card ${isActive ? "is-active" : ""}`}
                onClick={() => setActiveIndex(index)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  x: xPosition,
                  scale: scaleAmount,
                  zIndex: zIndexValue,
                  opacity: opacityValue,
                  boxShadow: shadow,
                  rotateY: offset * -12,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 28,
                  mass: 0.8,
                }}
              >
                <div className="card-img-wrapper">
                  {/* Added vibrant background blob behind the image */}
                  <div
                    className="card-blob"
                    style={{ background: member.glow }}
                  />
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="card-img"
                    draggable="false"
                  />
                  <div className="card-gradient-overlay" />
                </div>

                <div className="glass-panel">
                  <div className="info-group">
                    <h3 className="card-name">{member.name}</h3>
                    <p className="card-role">{member.role}</p>
                  </div>
                  <a
                    href={member.linkedin}
                    className="social-btn"
                    aria-label={`LinkedIn profile of ${member.name}`}
                    onClick={(e) => {
                      if (!isActive) e.preventDefault();
                    }}
                  >
                    <LinkedIn />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
