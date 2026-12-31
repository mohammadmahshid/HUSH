"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/prevent", label: "Prevent" },
  { href: "/connect", label: "Connect" },
  { href: "/discover", label: "Discover" },
  { href: "/support", label: "Support" },
  { href: "/about", label: "About" },
];

export function SiteHeader({ hideBrand = false, dark = false }: { hideBrand?: boolean; dark?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header className={`site-header${dark ? " home-header" : ""}`}>
      {!hideBrand && (
        <Link href="/" className="brand" aria-label="HUSH home">
          HUSH<span>.</span>
        </Link>
      )}
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <Link href="/login" className="header-login">
          Log in
        </Link>
        <Link href="/support" className="header-support">
          Get support
        </Link>
      </div>
      <button
        className="menu-button"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="mobile-login"
            onClick={() => setOpen(false)}
          >
            Log in
          </Link>
        </nav>
      )}
    </header>
  );
}
