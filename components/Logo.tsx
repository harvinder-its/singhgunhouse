type Props = { color?: string; className?: string };

// Nameplate logo. Text is set in EB Garamond (self-hosted via next/font).
export default function Logo({ color = "#14223D", className }: Props) {
  return (
    <svg viewBox="0 0 1400 420" role="img" aria-label="Singh Gun House, Chandigarh, established 1975" className={className}>
      <path d="M 50 4 H 1350 A 46 46 0 0 0 1396 50 V 370 A 46 46 0 0 0 1350 416 H 50 A 46 46 0 0 0 4 370 V 50 A 46 46 0 0 0 50 4 Z" fill="none" stroke={color} style={{ strokeWidth: 7 }} />
      <path d="M 56 24 H 1344 A 32 32 0 0 0 1376 56 V 364 A 32 32 0 0 0 1344 396 H 56 A 32 32 0 0 0 24 364 V 56 A 32 32 0 0 0 56 24 Z" fill="none" stroke={color} style={{ strokeWidth: 2 }} />
      <text x="700.0" y="190.0" fill={color} opacity="1" style={{ fontFamily: "var(--font-garamond), Georgia, serif", fontWeight: 700, fontSize: 120, letterSpacing: 4, textAnchor: "middle" }}>SINGH GUN HOUSE</text>
      <line x1="123.4" y1="247" x2="486.1" y2="247" stroke={color} style={{ strokeWidth: 3 }} />
      <line x1="913.9" y1="247" x2="1276.6" y2="247" stroke={color} style={{ strokeWidth: 3 }} />
      <text x="707.0" y="258.0" fill={color} opacity="1" style={{ fontFamily: "var(--font-garamond), Georgia, serif", fontWeight: 600, fontSize: 34, letterSpacing: 14, textAnchor: "middle" }}>CHANDIGARH</text>
      <path d="M 582.3515625 299.0 H 817.6484375 A 12 12 0 0 0 829.6484375 311.0 V 349.0 A 12 12 0 0 0 817.6484375 361.0 H 582.3515625 A 12 12 0 0 0 570.3515625 349.0 V 311.0 A 12 12 0 0 0 582.3515625 299.0 Z" fill="none" stroke={color} style={{ strokeWidth: 3 }} />
      <text x="703.0" y="342.0" fill={color} opacity="1" style={{ fontFamily: "var(--font-garamond), Georgia, serif", fontWeight: 600, fontSize: 34, letterSpacing: 6, textAnchor: "middle" }}>EST. 1975</text>
      </svg>
  );
}
