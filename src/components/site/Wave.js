import { WAVES } from "@/lib/site/waves";

// Animated wave between two sections. The SVG is the exact approved design.
export default function Wave({ kind }) {
  const wave = WAVES[kind];
  if (!wave) return null;
  return (
    <div
      className={wave.className}
      aria-hidden="true"
      style={wave.style}
      dangerouslySetInnerHTML={{ __html: wave.html }}
    />
  );
}
