// Purely decorative, fixed-position background layer: a handful of softly
// falling/swaying leaves. Kept intentionally subtle (low opacity, slow
// motion, no interaction) so it never competes with the clinical UI, and it
// respects prefers-reduced-motion. No dependencies — plain inline SVG.

const LEAF_PATH =
  "M12 2C7 6 4 11 4 15a8 8 0 0 0 16 0c0-4-3-9-8-13Z";

type LeafSpec = {
  left: string;
  size: number;
  duration: number;
  swayDuration: number;
  delay: number;
  color: string;
};

const LEAVES: LeafSpec[] = [
  { left: "6%", size: 22, duration: 26, swayDuration: 6, delay: 0, color: "#67344f" },
  { left: "18%", size: 16, duration: 32, swayDuration: 7, delay: 4, color: "#35a66f" },
  { left: "34%", size: 20, duration: 22, swayDuration: 5, delay: 8, color: "#67344f" },
  { left: "52%", size: 14, duration: 30, swayDuration: 8, delay: 2, color: "#35a66f" },
  { left: "68%", size: 24, duration: 27, swayDuration: 6, delay: 10, color: "#67344f" },
  { left: "80%", size: 17, duration: 24, swayDuration: 5, delay: 6, color: "#35a66f" },
  { left: "92%", size: 19, duration: 33, swayDuration: 7, delay: 1, color: "#67344f" },
];

export default function LeafAmbience() {
  return (
    <div className="leaf-layer" aria-hidden="true">
      {LEAVES.map((leaf, i) => (
        <svg
          key={i}
          className="leaf"
          viewBox="0 0 24 24"
          width={leaf.size}
          height={leaf.size}
          style={{
            left: leaf.left,
            animationDuration: `${leaf.duration}s, ${leaf.swayDuration}s`,
            animationDelay: `${leaf.delay}s, ${leaf.delay}s`,
          }}
        >
          <path d={LEAF_PATH} fill={leaf.color} />
        </svg>
      ))}
    </div>
  );
}
