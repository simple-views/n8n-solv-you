import { motion } from "framer-motion";

/**
 * Pulsing connector bridge between Problem -> Solution sections.
 * Vertical animated dashed path with traveling dash offset and a moving glow node.
 */
const ConnectorBridge = () => {
  return (
    <div
      className="relative w-full h-32 md:h-40 overflow-hidden pointer-events-none"
      style={{ background: "#020617" }}
      aria-hidden="true"
    >
      {/* Soft background glow that subtly shifts hue from warm (problem) to cool (solution) */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[160px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse, rgba(249,115,22,0.10), rgba(14,165,233,0.10) 60%, transparent 80%)",
        }}
        animate={{ opacity: [0.55, 0.95, 0.55] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <svg
        className="absolute left-1/2 -translate-x-1/2 h-full"
        width="80"
        height="100%"
        viewBox="0 0 80 160"
        preserveAspectRatio="none"
        fill="none"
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
          animate={{ strokeDashoffset: -180 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          style={{ filter: "drop-shadow(0 0 6px rgba(14,165,233,0.55))" }}
        />

        {/* Traveling glow node */}
        <motion.circle
          cx="40"
          r="6"
          fill="url(#bridgeNode)"
          initial={{ cy: 0 }}
          animate={{ cy: 160 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
};

export default ConnectorBridge;
