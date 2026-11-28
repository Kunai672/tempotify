import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#0a0a0a] text-white/70 py-12 px-4 overflow-hidden">
      {/* Ambient bottom radial glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-[radial-gradient(circle,rgba(29,185,84,0.12)_0%,rgba(10,10,10,0)_70%)] blur-[80px]" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 text-xs">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full overflow-hidden border border-white/10 p-0.5">
            <img
              src="/images/assets/Tempotify_logo.png"
              alt="Tempotify"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <span className="font-bold text-white tracking-tight">Tempotify</span>
          <span className="text-white/40">| Same most played tracks, aesthetic perfection.</span>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-white/60">
          <Link href="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors">
            Terms & Conditions
          </Link>
          <Link href="/privacy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
        </div>

        {/* Copyright notice */}
        <div className="text-white/40 font-mono text-[11px]">
          © {new Date().getFullYear()} tempotify.app. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
