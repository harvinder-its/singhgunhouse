type Props = { variant?: "light" | "dark"; iconOnly?: boolean; className?: string };

/**
 * Singh Gun House logo, served as cached SVG files from /public/assets (outlined paths, no fonts).
 * The light variant swaps to the reverse file in dark mode via CSS (.logo-l / .logo-d).
 */
export default function Logo({ variant = "light", iconOnly = false, className = "" }: Props) {
  const alt = "Singh Gun House, Chandigarh, established 1975";
  if (iconOnly) {
    const src = variant === "dark" ? "/assets/logo-icon-dark.svg" : "/assets/logo-icon.svg";
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={className} src={src} alt="" width={120} height={140} aria-hidden="true" />;
  }
  if (variant === "dark") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={className} src="/assets/logo-reverse.svg" alt={alt} width={579} height={140} />;
  }
  return (
    <span className={`logo-swap ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-l" src="/assets/logo.svg" alt={alt} width={579} height={140} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-d" src="/assets/logo-reverse.svg" alt="" aria-hidden="true" width={579} height={140} />
    </span>
  );
}
