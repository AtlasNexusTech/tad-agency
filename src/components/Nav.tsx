"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, Leaf } from "lucide-react";

const links = [
  { href: "/services", label: "Services" },
  { href: "/devis", label: "Devis" },
  { href: "/reservation", label: "Réserver" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-forest-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-forest-700 hover:text-forest-500 transition-colors">
            <Leaf className="w-7 h-7" />
            <span className="font-display text-xl font-bold tracking-tight">TAD Agency</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-forest-700 hover:text-forest-500 transition-colors font-medium text-sm uppercase tracking-wider">
                {l.label}
              </Link>
            ))}
            <Link href="/devis" className="btn-primary text-sm">
              Demander un devis
            </Link>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden p-2 text-forest-700" onClick={() => setOpen(!open)}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-forest-100 bg-white">
          <div className="px-4 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-forest-700 hover:text-forest-500 transition-colors font-medium text-sm uppercase tracking-wider">
                {l.label}
              </Link>
            ))}
            <Link href="/devis" onClick={() => setOpen(false)} className="btn-primary text-sm text-center">
              Demander un devis
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
