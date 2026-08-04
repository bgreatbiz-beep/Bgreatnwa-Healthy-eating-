"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/store", label: "Store" },
  { href: "/resources", label: "Free Resources" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-black/5 bg-cream/90 backdrop-blur dark:bg-[#14201a]/90 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
            <circle cx="17" cy="17" r="16" stroke="#2E7D32" strokeWidth="1.5" />
            <path
              d="M17 26C17 26 10 22 10 15C10 10 13 7 17 7C21 7 24 10 24 15C24 22 17 26 17 26Z"
              fill="#66BB6A"
              fillOpacity="0.35"
            />
            <path d="M17 26V9" stroke="#2E7D32" strokeWidth="1.2" />
            <circle cx="17" cy="8" r="1.6" fill="#D4AF37" />
          </svg>
          <span className="display text-[1.05rem] font-semibold">
            Bgreatnwa <span className="text-deep-green">Healthy Lifestyle</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`nav-link ${pathname === l.href ? "active" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/#newsletter" className="btn-primary hidden !py-2.5 !px-5 text-sm sm:inline-flex">
            Join free
          </Link>
          <button
            className="md:hidden text-2xl"
            aria-label="Open menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-black/5 bg-cream px-6 py-4 dark:bg-[#14201a] dark:border-white/10 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-link py-2"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
