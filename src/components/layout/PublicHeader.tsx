"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, HeartPulse, Menu, X } from "lucide-react";

const links = [
  ["Our doctors", "/doctors"],
  ["Departments", "/departments"],
  ["Services", "/services"],
  ["About us", "/about"],
] as const;

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  return (
    <header className="public-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="SmartCare home">
          <span className="brand-mark"><HeartPulse size={21} strokeWidth={2.5} /></span>
          <span>smart<span>care</span><small>HEALTH, WITH HEART</small></span>
        </Link>
        <nav id="public-navigation" className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link className="mobile-auth-link" href="/login" onClick={() => setOpen(false)}>Log in</Link>
          <Link className="mobile-auth-link mobile-register-link" href="/register" onClick={() => setOpen(false)}>Create an account <ArrowUpRight size={16} /></Link>
          <Link className="mobile-cta" href="/appointment" onClick={() => setOpen(false)}>Book a visit <ArrowUpRight size={16} /></Link>
        </nav>
        <div className="header-actions">
          <Link className="login-link" href="/login">Log in</Link>
          <Link className="button button-outline header-register" href="/register">Register</Link>
          <Link className="button button-dark header-cta" href="/appointment">Book a visit <ArrowUpRight size={16} /></Link>
          <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-controls="public-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}
