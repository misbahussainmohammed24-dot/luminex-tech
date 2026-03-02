"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => pathname === path;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`lux-navbar ${scrolled ? "lux-navbar-scrolled" : ""}`}>
      <div className="lux-nav-container">

        {/* LOGO */}
        <div className="lux-logo">
          <Link href="/" onClick={closeMenu}>
            LUMINEX TECH
          </Link>
        </div>

        {/* DESKTOP NAV */}
        <nav className="lux-nav-links">
          <Link href="/" className={isActive("/") ? "active-link" : ""}>
            Home
          </Link>

          <Link href="/services/website" className={isActive("/services/website") ? "active-link" : ""}>
            Website
          </Link>

          <Link href="/services/ai" className={isActive("/services/ai") ? "active-link" : ""}>
            AI Solutions
          </Link>

          <Link href="/services/growth" className={isActive("/services/growth") ? "active-link" : ""}>
            Growth
          </Link>

          <Link
            href="/contact"
            className={`lux-nav-cta ${isActive("/contact") ? "active-link" : ""}`}
          >
            Contact
          </Link>
        </nav>

        {/* HAMBURGER */}
        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="mobile-menu">
          <Link href="/" onClick={closeMenu}>Home</Link>
          <Link href="/services/website" onClick={closeMenu}>Website</Link>
          <Link href="/services/ai" onClick={closeMenu}>AI Solutions</Link>
          <Link href="/services/growth" onClick={closeMenu}>Growth</Link>
          <Link href="/contact" onClick={closeMenu}>Contact</Link>
        </div>
      )}
    </header>
  );
}