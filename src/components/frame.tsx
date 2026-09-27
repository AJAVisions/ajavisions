import type { CSSProperties } from "react";

/**
 * A graded, grainy "footage" placeholder. Swap for a real <video> or poster once footage is ready.
 */
export function Frame({
  grade,
  className = "",
  animated = false,
}: {
  grade: [string, string];
  className?: string;
  animated?: boolean;
}) {
  const [shadow, light] = grade;
  const style = { "--shadow": shadow, "--light": light } as CSSProperties;

  return (
    <div
      aria-hidden
      style={style}
      className={`grain absolute inset-0 overflow-hidden bg-[var(--shadow)] ${className}`}
    >
      <div
        className={`absolute -inset-1/4 opacity-90 ${animated ? "animate-drift" : "transition-transform duration-[2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"}`}
        style={{
          background:
            "radial-gradient(40% 50% at 30% 40%, var(--light) 0%, transparent 70%), radial-gradient(30% 40% at 75% 65%, color-mix(in oklab, var(--light) 60%, white) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className={`absolute -inset-1/4 mix-blend-screen opacity-40 ${animated ? "animate-drift-slow" : ""}`}
        style={{
          background:
            "linear-gradient(115deg, transparent 35%, color-mix(in oklab, var(--light) 70%, #ffb070) 50%, transparent 65%)",
          filter: "blur(30px)",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.75)_100%)]" />
    </div>
  );
}
