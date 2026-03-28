"use client";

import { useState } from "react";
import Image from "next/image";

const navLinks = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Zonas", href: "#zonas" },
  { label: "Propiedades", href: "#propiedades" },
  { label: "Servicios", href: "#servicios" },
  { label: "Contacto", href: "#contacto", isCta: true },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="https://lh3.googleusercontent.com/p/AF1QipNmZp6iHSDLL-0YPpmRrdLNfR7WughsPyVxnD6a=w600-h650-p-k-no"
            alt="Entre Sierras Logo"
            width={83}
            height={83}
            className="rounded-full object-cover"
            unoptimized
          />
          <div className="leading-tight">
            <p
              className="text-xl font-bold text-[#3a6b35]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Entre Sierras
            </p>
            <p className="text-xs text-[#8b6343] tracking-widest uppercase">
              Inmobiliaria Cordobesa
            </p>
            <p className="text-[10px] text-gray-900 tracking-wide font-bold">
              MP. 1243
            </p>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          {navLinks.map((link) =>
            link.isCta ? (
              <a
                key={link.href}
                href={link.href}
                className="px-5 py-2 bg-[#3a6b35] text-white rounded-full hover:bg-[#2a4f28] transition-colors"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#3a6b35] transition-colors"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        {/* Hamburger button - visible on mobile only */}
        <button
          type="button"
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block h-0.5 w-6 bg-gray-700 rounded transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-gray-700 rounded transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-gray-700 rounded transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <nav
        className={`md:hidden overflow-hidden transition-all duration-300 bg-white/95 backdrop-blur-md ${
          menuOpen ? "max-h-96 border-t border-gray-100" : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) =>
            link.isCta ? (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-5 py-2 bg-[#3a6b35] text-white rounded-full text-center hover:bg-[#2a4f28] transition-colors text-sm font-medium"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 hover:text-[#3a6b35] transition-colors text-sm font-medium py-1"
              >
                {link.label}
              </a>
            )
          )}
        </div>
      </nav>
    </header>
  );
}
