import React from "react";
import { motion } from "framer-motion";

type GradientDotsProps = React.ComponentProps<typeof motion.div> & {
  dotSize?: number;
  spacing?: number;
  duration?: number;
  colorCycleDuration?: number;
  backgroundColor?: string;
};

export function GradientDots({
  dotSize = 8,
  spacing = 10,
  duration = 30,
  colorCycleDuration = 6,
  backgroundColor = "hsl(var(--background))",
  className,
  style,
  ...props
}: GradientDotsProps) {
  const hexSpacing = spacing * 1.732;
  const driftDuration = Math.max(duration, colorCycleDuration * 3);
  const dot = `radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.22) 1.25px, transparent 1.65px)`;
  const dotMask = `radial-gradient(circle at 50% 50%, #000 1.4px, transparent ${dotSize}px)`;

  return (
    <motion.div
      className={`absolute inset-0 overflow-hidden ${className ?? ""}`}
      style={{
        ...style,
        backgroundColor,
        "--gradient-dots-duration": `${driftDuration}s`,
      } as React.CSSProperties}
      {...props}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundColor,
          backgroundBlendMode: "screen, screen",
          backgroundImage: `${dot}, ${dot}`,
          backgroundSize: `${spacing}px ${hexSpacing}px, ${spacing}px ${hexSpacing}px`,
          backgroundPosition: `0 0, ${spacing / 2}px ${hexSpacing / 2}px`,
        }}
      />
      <div
        className="gradient-dots-field absolute -inset-24"
        style={{
          backgroundImage: `
            conic-gradient(from 180deg at 50% 50%,
              hsl(var(--primary) / 0.68),
              hsl(var(--accent) / 0.42),
              hsl(var(--secondary) / 0.28),
              hsl(var(--primary) / 0.68)
            )
          `,
          maskImage: `${dotMask}, ${dotMask}`,
          maskPosition: `0 0, ${spacing / 2}px ${hexSpacing / 2}px`,
          maskSize: `${spacing}px ${hexSpacing}px, ${spacing}px ${hexSpacing}px`,
          WebkitMaskImage: `${dotMask}, ${dotMask}`,
          WebkitMaskPosition: `0 0, ${spacing / 2}px ${hexSpacing / 2}px`,
          WebkitMaskSize: `${spacing}px ${hexSpacing}px, ${spacing}px ${hexSpacing}px`,
        }}
      />
    </motion.div>
  );
}
