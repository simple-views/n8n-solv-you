import { motion, useMotionValue, useSpring } from "framer-motion";
import { ReactNode, useRef, MouseEvent } from "react";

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
 */
const MagneticButton = ({
  children,
  className,
  radius = 40,
  strength = 14,
}: MagneticButtonProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.5 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);

    // Only attract when cursor is within the activation radius around the button edge
    const activation = Math.max(rect.width, rect.height) / 2 + radius;
    if (dist > activation) {
      x.set(0);
      y.set(0);
      return;
    }

    const factor = Math.min(1, (activation - dist) / activation);
    x.set((dx / activation) * strength * factor * 1.6);
    y.set((dy / activation) * strength * factor * 1.6);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY, display: "inline-block" }}
    >
      {children}
    </motion.div>
  );
};

export default MagneticButton;
