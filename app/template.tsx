// Next.js re-mounts `template.tsx` (unlike `layout.tsx`, which persists) on
// every navigation, so applying a CSS-only enter animation here gives every
// page a smooth, gentle fade/slide-in transition without adding a client
// animation library. Kept short and easing-based so it reads as calm rather
// than flashy, and it respects prefers-reduced-motion (see globals.css).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
