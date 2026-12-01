import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Singh Gun House" },
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <span className="label">Error 404</span>
        <h1>Page not found.</h1>
        <p className="ph-intro">
          The page may have moved. Try the <Link href="/">home page</Link>, browse <Link href="/the-gunroom/">the Gunroom</Link> or read our{" "}
          <Link href="/blog/">news and guides</Link>.
        </p>
      </div>
    </section>
  );
}
