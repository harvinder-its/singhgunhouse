"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { categories, guides, nav, productBySlug, services, site } from "@/lib/site";

type MegaCol = { label: string; links: { label: string; href: string; note?: string }[] };
const cat = (slug: string) => {
  const c = categories.find((x) => x.slug === slug)!;
  return { label: c.name, href: `/the-gunroom/${c.slug}/` };
};
const venom = productBySlug("venom-x-pcp-air-pistol");

const MEGA: Record<string, { cols: MegaCol[]; feature: React.ReactNode; all: string }> = {
  "/the-gunroom/": {
    all: "View the full Gunroom",
    cols: [
      { label: "Handguns", links: [cat("pistols-revolvers")] },
      { label: "Long Arms", links: [cat("rifles"), cat("shotguns")] },
      { label: "Air Guns & More", links: [cat("air-guns"), cat("ammunition-accessories"), cat("antique-collectable")] },
    ],
    feature: venom ? (
      <Link className="mf-card" href={`/the-gunroom/product/${venom.slug}/`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={venom.image} alt="" loading="lazy" />
        <span className="mf-tag">In store now</span>
        <span className="mf-title">{venom.name}</span>
        <span className="mf-link">
          View details <span aria-hidden="true">&rarr;</span>
        </span>
      </Link>
    ) : null,
  },
  "/services/": {
    all: "All services",
    cols: [
      { label: "Care & Repair", links: services.slice(0, 2).map((x) => ({ label: x.title, href: "/services/" })) },
      { label: "Valuation & Custody", links: services.slice(2).map((x) => ({ label: x.title, href: "/services/" })) },
    ],
    feature: (
      <Link className="mf-panel" href="/services/#book">
        <span className="mf-tag">Book a service</span>
        <span className="mf-title">Bring it in. We will take care of it.</span>
        <span className="mf-link">
          Book now <span aria-hidden="true">&rarr;</span>
        </span>
      </Link>
    ),
  },
  "/licence-help/": {
    all: "Licence Help Centre",
    cols: [
      { label: "Getting a Licence", links: guides.slice(0, 2).map((g) => ({ label: g.title, href: `/licence-help/${g.slug}/` })) },
      { label: "Changes & Paperwork", links: guides.slice(2).map((g) => ({ label: g.title, href: `/licence-help/${g.slug}/` })) },
    ],
    feature: (
      <a className="mf-panel" href={`tel:${site.phone.tel}`}>
        <span className="mf-tag">Need guidance?</span>
        <span className="mf-title">Call us and we will explain it plainly.</span>
        <span className="mf-link">{site.phone.display}</span>
      </a>
    ),
  },
};

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <>
      <div className="util">
        <div className="wrap">
          <span className="hide-sm">
            {site.address.line1}, near Taj Hotel, {site.address.city}
          </span>
          <span>
            {site.hours.short} &nbsp;·&nbsp; <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
          </span>
        </div>
      </div>
      <header>
        <div className="wrap head">
          <Link className="logo" href="/" aria-label="Singh Gun House home">
            <Logo />
          </Link>
          <nav id="nav" aria-label="Main" className={open ? "open" : undefined}>
            {nav.map((item) => {
              const current = path?.startsWith(item.href.slice(0, -1)) ? "page" : undefined;
              const mega = MEGA[item.href];
              const link = (
                <Link className="nl" href={item.href} aria-current={current} onClick={() => setOpen(false)}>
                  {item.label}
                  {mega && (
                    <svg className="chev" viewBox="0 0 10 6" aria-hidden="true">
                      <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  )}
                </Link>
              );
              if (!mega) return <span key={item.href} className="nav-item">{link}</span>;
              return (
                <span key={item.href} className="nav-item has-mega">
                  {link}
                  <div className="mega">
                    <div className="wrap mega-grid">
                      {mega.cols.map((col) => (
                        <div className="mega-col" key={col.label}>
                          <span className="mega-label">{col.label}</span>
                          <ul>
                            {col.links.map((l) => (
                              <li key={l.href}>
                                <Link href={l.href}>
                                  <span>{l.label}</span>
                                  {l.note && <small>{l.note}</small>}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <div className="mega-feature">{mega.feature}</div>
                    </div>
                    <div className="mega-foot">
                      <div className="wrap">
                        <span>Sales in store only, to holders of a valid arms licence.</span>
                        <Link href={item.href}>
                          {mega.all} <span aria-hidden="true">&rarr;</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </span>
              );
            })}
          </nav>
          <div className="head-right">
            <ThemeToggle />
            <a className="btn btn-navy head-call" href={`tel:${site.phone.tel}`}>
              Call the Store
            </a>
            <button className="menu-btn" aria-controls="nav" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {open ? "CLOSE" : "MENU"}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
