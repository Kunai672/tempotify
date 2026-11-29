"use client";
import React from "react";
import GlassCard from "./GlassCard";
import { Clock, Download, ListMusic, Layers } from "lucide-react";

export default function BentoGrid() {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs font-mono uppercase tracking-widest text-[#1DB954] mb-3">
          What&apos;s Included
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
          Customize your top 10
        </h2>
        <p className="mt-4 text-white/60 text-sm md:text-base">
          Pick a template, switch between your top artists or tracks, choose a time range, and save the image.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Bento 1: 12 Templates */}
        <GlassCard className="md:col-span-2 overflow-hidden relative" delay={0.05}>
          <div>
            <div className="h-10 w-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#1DB954] mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              12 templates to choose from
            </h3>
            <p className="text-white/60 text-sm mt-2 max-w-lg">
              Switch between Onyx Glass, Newspaper, Polaroid, Note, Hot Pink, Matcha, Hello Kitty, Kuromi, Cinnamoroll, GTA 6, GTA 5, and Street depending on the look you want to post.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {[
              { name: "Onyx Glass", tag: "Dark Glass", color: "border-[#1DB954]/40 text-[#1DB954]" },
              { name: "Newspaper", tag: "Editorial", color: "border-stone-400/30 text-stone-200" },
              { name: "Polaroid", tag: "Photo Grid", color: "border-zinc-500/30 text-zinc-200" },
              { name: "Note", tag: "Memo", color: "border-amber-400/30 text-amber-200" },
              { name: "Hot Pink", tag: "Bubbly", color: "border-pink-500/40 text-pink-300" },
              { name: "Matcha", tag: "Tea Room", color: "border-[#4A6B41]/50 text-[#A8C69F]" },
              { name: "Hello Kitty", tag: "Gingham", color: "border-[#E6002D]/50 text-[#FF859D]" },
              { name: "Kuromi", tag: "Punk Zine", color: "border-[#FF2E93]/50 text-[#C084FC]" },
              { name: "Cinnamoroll", tag: "Sky Café", color: "border-[#5BA3C7]/50 text-[#BAE2F8]" },
              { name: "GTA 6", tag: "Vice FM", color: "border-[#00F0FF]/50 text-[#FF85C0]" },
              { name: "GTA 5", tag: "Heist HUD", color: "border-[#56A832]/50 text-[#F2B705]" },
              { name: "Street", tag: "Lookbook", color: "border-[#FF4D00]/50 text-[#E8FF00]" },
            ].map((t) => (
              <div
                key={t.name}
                className={`px-3.5 py-2 rounded-xl bg-white/[0.03] border ${t.color} text-xs`}
              >
                <p className="font-semibold">{t.name}</p>
                <p className="text-[10px] opacity-65 mt-0.5">{t.tag}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Bento 2: Top Artists or Top Tracks */}
        <GlassCard delay={0.1}>
          <div>
            <div className="h-10 w-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#1DB954] mb-4">
              <ListMusic className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">
              Top Artists or Top Tracks
            </h3>
            <p className="text-white/60 text-xs sm:text-sm mt-2 leading-relaxed">
              Generate a top 10 list of either your most played artists or your most played tracks directly from your Spotify account.
            </p>
          </div>
          <div className="mt-6 flex gap-2">
            <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs text-white/80">
              Top Artists
            </span>
            <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs text-white/80">
              Top Tracks
            </span>
          </div>
        </GlassCard>

        {/* Bento 3: Time Ranges */}
        <GlassCard delay={0.15}>
          <div>
            <div className="h-10 w-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#1DB954] mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">
              Three Spotify time ranges
            </h3>
            <p className="text-white/60 text-xs sm:text-sm mt-2 leading-relaxed">
              Filter your listening history by Last Month, Last 6 Months, or Last Year and preview changes before saving.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {["Last Month", "Last 6 Months", "Last Year"].map((span) => (
              <span
                key={span}
                className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] text-white/75 font-mono"
              >
                {span}
              </span>
            ))}
          </div>
        </GlassCard>

        {/* Bento 4: Preview & JPEG Export */}
        <GlassCard className="md:col-span-2" delay={0.2}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="h-10 w-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#1DB954] mb-4">
                <Download className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-white">
                Preview and export as JPEG
              </h3>
              <p className="text-white/60 text-sm mt-2 max-w-md leading-relaxed">
                See your rendered 540×960 portrait card live in the browser before downloading it as a JPEG image ready to post.
              </p>
            </div>

            <div className="shrink-0 flex flex-col gap-2 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] font-mono text-xs">
              <div className="text-white/85 font-semibold">Export Specs</div>
              <div className="text-white/55">Format: .jpeg</div>
              <div className="text-white/55">Dimensions: 540 × 960 (9:16)</div>
              <div className="text-[#1DB954]">Client-side image render</div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
