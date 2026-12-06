type Props = { variant?: "light" | "dark"; iconOnly?: boolean; className?: string };

/**
 * Singh Gun House logo, full lockup served as WebP from /public/assets (client-approved artwork); icon as SVG.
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
    return <img className={className} loading="lazy" decoding="async" src="/assets/logo-main-light.webp" srcSet="/assets/logo-main-light-480.webp 480w, /assets/logo-main-light.webp 720w" sizes="(max-width: 640px) 200px, 256px" alt={alt} width={720} height={173} />;
  }
  return (
    <span className={`logo-swap ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-l" src="/assets/logo-main.webp" srcSet="/assets/logo-main-480.webp 480w, /assets/logo-main.webp 720w" sizes="(max-width: 640px) 200px, 256px" alt={alt} width={720} height={173} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-d" fetchPriority="low" src="/assets/logo-main-light.webp" srcSet="/assets/logo-main-light-480.webp 480w, /assets/logo-main-light.webp 720w" sizes="(max-width: 640px) 200px, 256px" alt="" aria-hidden="true" width={720} height={173} />
    </span>
  );
}
