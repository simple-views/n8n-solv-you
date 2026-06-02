import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ReactNode, useRef, useEffect, useCallback, PointerEvent as ReactPointerEvent } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  /** Distance (px) within which the button starts pulling toward the cursor */
  radius?: number;
  /** Max translation amount in px */
  strength?: number;
}

/**
 * Magnetic wrapper: when the cursor is within `radius` px of the element center,
 * the child translates toward the cursor (capped by `strength`). Smoothed with a spring.
 *
 * Performance safeguards:
 * - rAF-throttled pointer handler (max 1 update per frame)
 * - Disabled on coarse pointers (touch/mobile) and when prefers-reduced-motion
 * - GPU-friendly translate3d via framer's `x`/`y` motion values + will-change
 */
const MagneticButton = ({
  children,
  className,
  radius = 40,
  strength = 14,
}: MagneticButtonProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.5 });

  const rafRef = useRef<number | null>(null);
  const pendingRef = useRef<{ cx: number; cy: number } | null>(null);
  const enabledRef = useRef(true);

  // Disable on coarse pointer devices (touch) or reduced motion
  useEffect(() => {
    const coarse =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(pointer: coarse)").matches;
    enabledRef.current = !coarse && !prefersReducedMotion;
  }, [prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const flush = useCallback(() => {
    rafRef.current = null;
    const el = ref.current;
    const pending = pendingRef.current;
    if (!el || !pending) return;

    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = pending.cx - cx;
    const dy = pending.cy - cy;
    const dist = Math.hypot(dx, dy);

    const activation = Math.max(rect.width, rect.height) / 2 + radius;
    if (dist > activation) {
      x.set(0);
      y.set(0);
      return;
    }

    const factor = Math.min(1, (activation - dist) / activation);
    x.set((dx / activation) * strength * factor * 1.6);
    y.set((dy / activation) * strength * factor * 1.6);
  }, [radius, strength, x, y]);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!enabledRef.current || e.pointerType !== "mouse") return;
    pendingRef.current = { cx: e.clientX, cy: e.clientY };
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(flush);
    }
  };

  const handlePointerLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    pendingRef.current = null;
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        x: springX,
        y: springY,
        display: "inline-block",
        willChange: "transform",
        transform: "translateZ(0)",
        backfaceVisibility: "hidden",
      }}
    >
      {children}
    </motion.div>
  );
};

export default MagneticButton;
