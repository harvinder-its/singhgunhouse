type Props = { variant?: "light" | "dark"; className?: string };

// Horizontal logo: SGH roundel + Bebas Neue wordmark. Fonts come from next/font via CSS variables.
export default function Logo({ variant = "light", className }: Props) {
  const dark = variant === "dark";
  const word = dark ? "#F5F0E6" : "#14223D";
  const ring = dark ? "#D9BC84" : "#B8955A";
  const sub = dark ? "#D9BC84" : "#7A5C2E";
  const disp = "var(--font-bebas), Impact, sans-serif";
  const sans = "var(--font-work), system-ui, sans-serif";
  return (
    <svg viewBox="0 0 548 140" role="img" aria-label="Singh Gun House, Chandigarh, established 1975" className={className}>
      <circle cx="70" cy="70" r="62" fill="#14223D" />
      <circle cx="70" cy="70" r="55" fill="none" stroke={ring} strokeWidth="1.5" />
      <circle cx="70" cy="70" r="50" fill="none" stroke={ring} strokeWidth=".75" opacity=".6" />
      <text x="70" y="48" textAnchor="middle" fill={ring} style={{ fontFamily: sans, fontWeight: 600, fontSize: 7.5, letterSpacing: 2.2 }}>
        EST.
      </text>
      <text x="70" y="82" textAnchor="middle" fill="#F5F0E6" style={{ fontFamily: disp, fontSize: 40, letterSpacing: 1.5 }}>
        SGH
      </text>
      <line x1="50" y1="90" x2="90" y2="90" stroke={ring} strokeWidth="1" />
      <text x="70" y="103" textAnchor="middle" fill={ring} style={{ fontFamily: sans, fontWeight: 600, fontSize: 9, letterSpacing: 2.6 }}>
        1975
      </text>
      <text x="158" y="84" fill={word} style={{ fontFamily: disp, fontSize: 66, letterSpacing: 2 }}>
        SINGH GUN HOUSE
      </text>
      <line x1="160" y1="98" x2="200" y2="98" stroke={ring} strokeWidth="2" />
      <text x="212" y="102" fill={sub} style={{ fontFamily: sans, fontWeight: 600, fontSize: 12.5, letterSpacing: 4.2 }}>
        CHANDIGARH · SECTOR 17
      </text>
    </svg>
  );
}
