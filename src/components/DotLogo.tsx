import { LOGO_DOTS, LOGO_H, LOGO_W } from "@/content/logoDots";

// The Black Piano dot-matrix logo as inline SVG. With `animate`, the dots
// switch on in a left-to-right sweep like an LED board (CSS only).
export function DotLogo({ animate = false, className = "" }: { animate?: boolean; className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}
      className={`dotlogo ${animate ? "dotlogo--animate" : ""} ${className}`}
      role="img"
      aria-label="Black Piano"
    >
      {LOGO_DOTS.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={4.6}
          // delay follows x position, with a little deterministic jitter per dot
          style={animate ? ({ "--d": `${Math.round(x * 1.4 + ((i * 37) % 11) * 18)}ms` } as React.CSSProperties) : undefined}
        />
      ))}
    </svg>
  );
}
