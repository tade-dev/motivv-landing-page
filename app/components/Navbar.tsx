"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";

const APP_STORE = "https://apps.apple.com/gb/app/motivv/id6763412889?mt=12";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#blocking", label: "Blocking" },
  { href: "#watch", label: "Apple Watch" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <header className={`site-nav${scrolled ? " scrolled" : ""}`}>
      <Link href="/" className="brand">
        <Logo />
        <span>motivv</span>
      </Link>
      <nav className={`nav-links${open ? " open" : ""}`} aria-label="Primary">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={(event) => go(event, link.href)}>
            {link.label}
          </a>
        ))}
        <a className="nav-cta" href={APP_STORE}>
          Download
        </a>
      </nav>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
