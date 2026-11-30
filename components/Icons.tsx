// Line icons for the services row. 1.4px brass strokes, 48px box.
const base = { width: 48, height: 48, viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const IconServicing = () => (
  <svg {...base} aria-hidden="true">
    <path d="M30 6a8 8 0 0 0-7.6 10.4L7 31.8a3.4 3.4 0 0 0 4.8 4.8l15.4-15.4A8 8 0 0 0 37.4 13l-5 5-4.6-1.2-1.2-4.6 5-5A8 8 0 0 0 30 6Z" />
    <circle cx="10.2" cy="33.6" r="1" />
  </svg>
);
export const IconRepairs = () => (
  <svg {...base} aria-hidden="true">
    <rect x="7" y="18" width="34" height="20" rx="1.5" />
    <path d="M17 18v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M7 27h34M21 25v4h6v-4" />
  </svg>
);
export const IconValuation = () => (
  <svg {...base} aria-hidden="true">
    <path d="M24 7v34M12 41h24M10 13h28M10 13l-5 13a5 5 0 0 0 10 0l-5-13ZM38 13l-5 13a5 5 0 0 0 10 0l-5-13Z" />
    <circle cx="24" cy="9" r="2" />
  </svg>
);
export const IconCustody = () => (
  <svg {...base} aria-hidden="true">
    <path d="M24 5 9 10.5v11c0 9.6 6.4 17.6 15 21 8.6-3.4 15-11.4 15-21v-11L24 5Z" />
    <rect x="18" y="22" width="12" height="9" rx="1" />
    <path d="M20.5 22v-3a3.5 3.5 0 0 1 7 0v3" />
  </svg>
);
