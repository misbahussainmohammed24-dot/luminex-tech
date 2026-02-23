"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => pathname === path;

  return (
    <header className={`lux-navbar ${scrolled ? "lux-navbar-scrolled" : ""}`}>
      <div className="lux-nav-container">

        {/* LOGO */}
        <div className="lux-logo">
          <Link href="/">LUMINEX TECH</Link>
        </div>

        {/* NAV LINKS */}
        <nav className="lux-nav-links">

          <Link
            href="/"
            className={isActive("/") ? "active-link" : ""}
          >
            Home
          </Link>

          <Link
            href="/services/website"
            className={isActive("/services/website") ? "active-link" : ""}
          >
            Website
          </Link>

          <Link
            href="/services/ai"
            className={isActive("/services/ai") ? "active-link" : ""}
          >
            AI Solutions
          </Link>

          <Link
            href="/services/growth"
            className={isActive("/services/growth") ? "active-link" : ""}
          >
            Growth
          </Link>

          <Link
            href="/contact"
            className={`lux-nav-cta ${isActive("/contact") ? "active-link" : ""}`}
          >
            Contact
          </Link>

        </nav>
      </div>
    </header>
  );
}