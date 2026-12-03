// Vector illustration of the DermaStamp, used until real product photos are added.
const NEEDLE_COLS = 13;

export default function StampVisual({ className, title = "DermaStamp microneedling stamp" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 440"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="sv-handle" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0a3b35" />
          <stop offset="0.45" stopColor="#14675c" />
          <stop offset="1" stopColor="#0a3b35" />
        </linearGradient>
        <linearGradient id="sv-plate" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9e4df" />
        </linearGradient>
        <linearGradient id="sv-needle" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#c4ccc9" />
          <stop offset="1" stopColor="#7d8a86" />
        </linearGradient>
        <radialGradient id="sv-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#c9f26b" stopOpacity="0.55" />
          <stop offset="1" stopColor="#c9f26b" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="220" r="190" fill="url(#sv-glow)" />
      <ellipse cx="200" cy="396" rx="108" ry="12" fill="#0b2b27" opacity="0.14" />

      {/* handle */}
      <rect x="160" y="22" width="80" height="210" rx="40" fill="url(#sv-handle)" />
      <rect x="176" y="40" width="9" height="150" rx="4.5" fill="#fff" opacity="0.14" />
      {[96, 118, 140, 162].map((y) => (
        <rect key={y} x="172" y={y} width="56" height="4" rx="2" fill="#0b2b27" opacity="0.35" />
      ))}

      {/* collar + plate */}
      <rect x="146" y="226" width="108" height="26" rx="10" fill="#0b2b27" />
      <rect x="108" y="246" width="184" height="46" rx="16" fill="url(#sv-plate)" />
      <rect x="108" y="246" width="184" height="46" rx="16" fill="none" stroke="#b9c9c3" />
      <rect x="132" y="262" width="136" height="6" rx="3" fill="#c9f26b" />

      {/* needles */}
      {Array.from({ length: NEEDLE_COLS }, (_, i) => {
        const x = 120 + i * (160 / (NEEDLE_COLS - 1));
        return (
          <g key={i}>
            <rect x={x - 1.6} y="292" width="3.2" height="40" rx="1.6" fill="url(#sv-needle)" />
            <circle cx={x} cy="334" r="1.4" fill="#5d6a66" />
          </g>
        );
      })}
    </svg>
  );
}
