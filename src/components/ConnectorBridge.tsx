import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Pulsing connector bridge between Problem -> Solution sections.
 * Vertical animated dashed path with traveling dash offset and a moving glow node.
 *
 * Performance safeguards:
 * - Respects prefers-reduced-motion (renders a static baseline)
 * - On small viewports (<768px) animation is simplified and slowed
 * - GPU-friendly: transform-only animations, will-change on animated nodes,
 *   no layout-triggering properties
 */
const ConnectorBridge = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const animationsOn = !prefersReducedMotion;
  // Slower, lighter on mobile
  const dashDuration = isMobile ? 5 : 3;
  const nodeDuration = isMobile ? 3.6 : 2.2;
  const glowDuration = isMobile ? 6 : 4;

  return (
    <div
      className="relative w-full h-32 md:h-40 overflow-hidden pointer-events-none"
      style={{ background: "#020617", contain: "layout paint" }}
      aria-hidden="true"
    >
      {/* Soft background glow that subtly shifts hue from warm (problem) to cool (solution) */}
      <motion.div
        className="absolute left-1/2 top-1/2 w-[700px] h-[160px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse, rgba(249,115,22,0.10), rgba(14,165,233,0.10) 60%, transparent 80%)",
          // Use transform for centering so framer can animate opacity without layout work
          transform: "translate3d(-50%, -50%, 0)",
          willChange: animationsOn ? "opacity" : undefined,
        }}
        animate={animationsOn ? { opacity: [0.55, 0.95, 0.55] } : { opacity: 0.7 }}
        transition={
          animationsOn
            ? { duration: glowDuration, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
      />

      <svg
        className="absolute left-1/2 h-full"
        width="80"
        height="100%"
        viewBox="0 0 80 160"
        preserveAspectRatio="none"
        fill="none"
        style={{ transform: "translate3d(-50%, 0, 0)" }}
      >
        <defs>
          <linearGradient id="bridgeStroke" x1="40" y1="0" x2="40" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#a855f7" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id="bridgeNode" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="1" />
            <stop offset="60%" stopColor="#0ea5e9" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Static faint baseline */}
        <line x1="40" y1="0" x2="40" y2="160" stroke="url(#bridgeStroke)" strokeOpacity="0.25" strokeWidth="1.5" />

        {/* Pulsing animated dashed path */}
        <motion.line
          x1="40"
          y1="0"
          x2="40"
          y2="160"
          stroke="url(#bridgeStroke)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="8 10"
          initial={{ strokeDashoffset: 0 }}
          animate={animationsOn ? { strokeDashoffset: -180 } : { strokeDashoffset: 0 }}
          transition={
            animationsOn
              ? { duration: dashDuration, repeat: Infinity, ease: "linear" }
              : undefined
          }
          style={{
            // Drop-shadow filter is GPU-heavy on mobile; drop it there
            filter: isMobile ? undefined : "drop-shadow(0 0 6px rgba(14,165,233,0.55))",
            willChange: animationsOn ? "stroke-dashoffset" : undefined,
          }}
        />

        {/* Traveling glow node — skip on reduced motion */}
        {animationsOn && (
          <motion.circle
            cx="40"
            r="6"
            fill="url(#bridgeNode)"
            initial={{ cy: 0 }}
            animate={{ cy: 160 }}
            transition={{ duration: nodeDuration, repeat: Infinity, ease: "easeInOut" }}
            style={{ willChange: "cy" }}
          />
        )}
      </svg>
    </div>
  );
};

export default ConnectorBridge;
