"use client";

import { useState } from "react";
import Image from "next/image";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Me" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certs", label: "Certificates" },
  { href: "#activities", label: "Activities" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--ink)]/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <div className="relative h-9 w-9 overflow-hidden rounded-full">
  <Image src="/profile/logo3.jpg" alt="Logo" fill priority sizes="36px" className="object-cover" />
</div>
        <button
          className="text-xl md:hidden"
          aria-label="เปิดเมนู"
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
        <ul className="hidden gap-6 text-sm font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-xs uppercase tracking-wider text-[var(--text-soft)] transition-colors hover:text-[var(--primary-light)]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {open && (
        <ul className="border-t border-[var(--line)] bg-[var(--panel)] md:hidden">
          {links.map((l) => (
            <li key={l.href} className="border-b border-[var(--line)]">
              <a
                href={l.href}
                className="block px-6 py-3 font-mono text-xs uppercase tracking-wider text-[var(--text-soft)]"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
