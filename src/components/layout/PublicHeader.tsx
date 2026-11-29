"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, HeartPulse, Menu, X } from "lucide-react";
import { Sheet } from "@/components/ui/Sheet";

const links = [
  ["Our doctors", "/doctors"],
  ["Departments", "/departments"],
  ["Services", "/services"],
  ["About us", "/about"],
] as const;

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-30 h-[68px] border-b border-emerald-950/10 bg-white/90 shadow-sm backdrop-blur-xl sm:h-[76px]">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link
          className="inline-flex shrink-0 items-center gap-2.5 text-[21px] font-extrabold leading-none tracking-[-1.2px] text-[#173e3a] sm:text-[22px]"
          href="/"
          aria-label="SmartCare home"
          onClick={closeMenu}
        >
          <span className="grid size-9 place-items-center rounded-xl bg-[#d9f2ed] text-[#09837a] sm:size-10">
            <HeartPulse size={21} strokeWidth={2.5} />
          </span>
          <span>
            smart<span className="text-[#07867c]">care</span>
            <small className="mt-1 block text-[7px] font-bold tracking-[1.45px] text-[#77908c]">HEALTH, WITH HEART</small>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}
              className={`text-[13px] font-medium transition-colors hover:text-[#087e78] ${pathname === href || pathname.startsWith(`${href}/`) ? "text-[#087e78]" : "text-[#516966]"}`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <Link className="text-[13px] font-semibold text-[#516966] transition-colors hover:text-[#087e78]" href="/login">
            Log in
          </Link>
          <Link className="rounded-lg border border-[#c6d8d3] px-4 py-2.5 text-xs font-semibold text-[#31534d] transition hover:bg-emerald-50" href="/register">
            Register
          </Link>
          <Link className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#123d39] px-4 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#087e78]" href="/appointment">
            Book a visit <ArrowUpRight size={15} />
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((isOpen) => !isOpen)}
          className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#d8e9e4] bg-gradient-to-br from-white to-[#edf8f5] text-[#087e78] shadow-[0_5px_14px_rgba(22,77,67,0.12)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(22,77,67,0.18)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39aa9a] lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <Sheet open={open} onOpenChange={setOpen} label="Main navigation">
        <div className="flex h-full flex-col p-6">
          <div className="mb-7 flex items-center justify-between">
            <span className="text-sm font-bold tracking-wide text-[#31534d]">Explore SmartCare</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="grid size-10 place-items-center rounded-xl border border-emerald-900/10 text-[#31534d] shadow-sm transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39aa9a]"
            >
              <X size={19} />
            </button>
          </div>
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}
                onClick={closeMenu}
                className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors hover:bg-emerald-50 hover:text-[#087e78] ${pathname === href || pathname.startsWith(`${href}/`) ? "bg-emerald-50 text-[#087e78]" : "text-[#516966]"}`}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 grid gap-3 border-t border-emerald-950/10 pt-5">
            <Link href="/login" onClick={closeMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-[#31534d] transition hover:bg-emerald-50">
              Log in
            </Link>
            <Link href="/register" onClick={closeMenu} className="flex items-center justify-between rounded-xl border border-[#c6d8d3] px-4 py-3 text-sm font-semibold text-[#31534d] transition hover:bg-emerald-50">
              Create an account <ArrowUpRight size={16} />
            </Link>
            <Link href="/appointment" onClick={closeMenu} className="mt-1 flex min-h-12 items-center justify-between rounded-xl bg-[#123d39] px-4 text-sm font-semibold text-white shadow-md transition hover:bg-[#087e78]">
              Book a visit <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </Sheet>
    </header>
  );
}
