import { GradientDots } from "@/components/ui/gradient-dots";

export function PageBackground() {
  return (
    <>
      <GradientDots
        className="fixed pointer-events-none opacity-40"
        dotSize={5}
        spacing={13}
        duration={42}
        colorCycleDuration={10}
        backgroundColor="hsl(262 45% 6%)"
      />
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_10%,hsl(var(--primary)/0.16),transparent_28%),radial-gradient(circle_at_88%_26%,hsl(var(--accent)/0.1),transparent_34%),linear-gradient(180deg,hsl(var(--background)/0.22),hsl(var(--background)/0.74)_58%,hsl(var(--background)/0.86))]" />
    </>
  );
}
