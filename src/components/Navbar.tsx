"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-[#131313]/90 backdrop-blur-xl flex justify-between items-center px-8 h-20 shadow-[0_4px_30px_rgba(255,0,255,0.1)]">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-[#ffabf3] to-[#ff00ff] bg-clip-text text-transparent font-headline"
          >
            VELVET VAULT
          </Link>
          <div className="hidden md:flex gap-6 items-center">
            <Link
              href="/"
              className="font-headline tracking-tight text-[#ffabf3] border-b-2 border-[#ffabf3] pb-1"
            >
              Games
            </Link>
            <Link
              href="#"
              className="font-headline tracking-tight text-[#dcbed4] hover:text-[#e5e2e1] transition-colors duration-300"
            >
              Categories
            </Link>
            <Link
              href="#"
              className="font-headline tracking-tight text-[#dcbed4] hover:text-[#e5e2e1] transition-colors duration-300"
            >
              VIP
            </Link>
            <Link
              href="#"
              className="font-headline tracking-tight text-[#dcbed4] hover:text-[#e5e2e1] transition-colors duration-300"
            >
              Deals
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-6 py-2 rounded-lg font-bold transition-all duration-200 active:scale-95 text-[#dcbed4] hover:text-[#ffabf3]">
            Login
          </button>
          <button className="px-6 py-2 rounded-lg font-bold bg-gradient-to-r from-primary to-primary-container text-on-primary transition-all duration-200 active:scale-95">
            Join Now
          </button>
        </div>
      </nav>
      <div className="fixed top-20 w-full h-px bg-gradient-to-b from-[#1c1b1b] to-transparent z-40" />
    </>
  );
}
