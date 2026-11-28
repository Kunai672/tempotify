"use client";
import React from "react";
import GlassCard from "./GlassCard";
import { Sparkles, ShieldCheck, Clock, Share2, Layers, Music } from "lucide-react";
import BadgePill from "./BadgePill";

export default function BentoGrid() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <BadgePill className="mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#1DB954]" />
          Designed for Music Aficionados
        </BadgePill>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
          Engineered for Aesthetic Perfection
        </h2>
        <p className="mt-4 text-white/60 text-sm md:text-base">
          Transform your raw Spotify listening stats into bespoke artwork ready to post and share in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Bento 1: Large Feature Card */}
        <GlassCard className="md:col-span-2 flex flex-col justify-between overflow-hidden relative">
          <div className="relative z-10">
            <span className="text-xs font-mono uppercase tracking-wider text-[#1DB954]">
              Template Engine
            </span>
            <h3 className="text-2xl font-bold text-white mt-2">
              Five Distinct Design Languages
            </h3>
            <p className="text-white/60 text-sm mt-2 max-w-md">
              From the tactile ink of vintage Newspapers to polaroid photo stacks, handwritten notes, bubbly Y2K pink, and the new futuristic Onyx Glass.
            </p>
          </div>

          <div className="mt-8 flex gap-3 overflow-x-auto pb-2 z-10">
            {[
              { name: "Onyx Glass", tag: "Cyber Dark", color: "border-emerald-500/40 text-emerald-400" },
              { name: "Newspaper", tag: "Editorial Ink", color: "border-stone-400/30 text-stone-300" },
              { name: "Polaroid", tag: "Instant Film", color: "border-zinc-500/30 text-zinc-300" },
              { name: "Note", tag: "Lined Memo", color: "border-amber-400/30 text-amber-300" },
              { name: "Hot Pink", tag: "Bubbly Y2K", color: "border-pink-500/40 text-pink-400" },
            ].map((t, idx) => (
              <div
                key={idx}
                className={`shrink-0 px-3.5 py-2 rounded-xl bg-white/[0.04] border ${t.color} text-xs font-medium backdrop-blur-md`}
              >
                <p className="font-semibold">{t.name}</p>
                <p className="text-[10px] opacity-70 mt-0.5">{t.tag}</p>
              </div>
            ))}
          </div>

          {/* Ambient Glow in corner of card */}
          <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-[#1DB954]/15 rounded-full blur-[80px] pointer-events-none" />
        </GlassCard>

        {/* Bento 2: Privacy / Direct Auth */}
        <GlassCard className="flex flex-col justify-between">
          <div>
            <div className="h-10 w-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#1DB954] mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono uppercase tracking-wider text-white/50">
              Zero Storage
            </span>
            <h3 className="text-xl font-bold text-white mt-1">
              Direct & 100% Private
            </h3>
            <p className="text-white/60 text-xs mt-2 leading-relaxed">
              Your Spotify tokens and listen counts live exclusively in your local browser session. No databases, no telemetry, no tracking.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-2 text-xs text-white/50">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Official Spotify OAuth Flow
          </div>
        </GlassCard>

        {/* Bento 3: Timeframe Flex */}
        <GlassCard className="flex flex-col justify-between">
          <div>
            <div className="h-10 w-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#1DB954] mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono uppercase tracking-wider text-white/50">
              Listening Eras
            </span>
            <h3 className="text-xl font-bold text-white mt-1">
              Select Any Timeframe
            </h3>
            <p className="text-white/60 text-xs mt-2 leading-relaxed">
              Switch seamlessly between your last 4 weeks of heavy rotation, past 6 months of vibes, or your all-time year-long soundtrack.
            </p>
          </div>
          <div className="mt-6 flex gap-1.5">
            {["4 Weeks", "6 Months", "All Year"].map((span, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] text-white/70 font-mono"
              >
                {span}
              </span>
            ))}
          </div>
        </GlassCard>

        {/* Bento 4: 1-Click Export */}
        <GlassCard className="md:col-span-2 flex flex-col justify-between relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 z-10">
            <div>
              <div className="h-10 w-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#1DB954] mb-4">
                <Share2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-white/50">
                Pixel-Perfect Export
              </span>
              <h3 className="text-2xl font-bold text-white mt-1">
                Story & Feed Ready JPEGs
              </h3>
              <p className="text-white/60 text-xs md:text-sm mt-2 max-w-md leading-relaxed">
                Rendered with sub-pixel typography and sharp rasterization. Download instantly to share on Instagram Stories, TikTok, Twitter/X, and BeReal.
              </p>
            </div>

            <div className="shrink-0 flex flex-col gap-2 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs text-white/80">
                <Music className="w-4 h-4 text-[#1DB954]" />
                <span className="font-semibold">Format: High-Res JPEG</span>
              </div>
              <div className="text-[11px] text-white/50 font-mono">
                Aspect: 1:1 Square & 9:16 Story
              </div>
              <div className="text-[11px] text-[#1DB954] font-medium">
                ✓ Ultra-fast client render
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
