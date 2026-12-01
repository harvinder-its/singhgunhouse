"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { nav, site } from "@/lib/site";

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
            {nav.map((item) => (
              <Link
                key={item.href}
                className="nl"
                href={item.href}
                aria-current={path?.startsWith(item.href.slice(0, -1)) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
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
