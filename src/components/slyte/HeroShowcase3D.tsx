"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Music, Share2, Disc3 } from "lucide-react";

interface HeroShowcase3DProps {
  onSelectTemplate?: (id: string) => void;
}

export default function HeroShowcase3D({ onSelectTemplate }: HeroShowcase3DProps) {
  const [activeTab, setActiveTab] = useState<number>(0);

  const mockTemplates = [
    {
      id: "onyx-1",
      name: "Onyx Glass",
      tag: "Flagship",
      accent: "#1DB954",
      bgClass: "bg-[#0c0d0e]/95 border-emerald-500/30 text-white",
      sampleTracks: [
        { title: "Blinding Lights", artist: "The Weeknd", plays: "3.8M", time: "3:20" },
        { title: "Starboy", artist: "The Weeknd, Daft Punk", plays: "3.1M", time: "3:50" },
        { title: "As It Was", artist: "Harry Styles", plays: "2.9M", time: "2:47" },
        { title: "One Dance", artist: "Drake, Wizkid", plays: "2.7M", time: "2:54" },
        { title: "Cruel Summer", artist: "Taylor Swift", plays: "2.5M", time: "2:58" },
      ],
    },
    {
      id: "newspaper-1",
      name: "Newspaper",
      tag: "Editorial",
      accent: "#d4d4d4",
      bgClass: "bg-[#f4efe6] text-black border-stone-300 shadow-2xl",
      sampleTracks: [
        { title: "Tempotify Daily", artist: "Front Page Edition", plays: "VOL. 01", time: "ISSUE 4" },
        { title: "Bohemian Rhapsody", artist: "Queen", plays: "A-SIDE", time: "5:55" },
        { title: "Hotel California", artist: "Eagles", plays: "TRACK 02", time: "6:30" },
        { title: "Dreams", artist: "Fleetwood Mac", plays: "TRACK 03", time: "4:14" },
        { title: "Paint It, Black", artist: "The Rolling Stones", plays: "TRACK 04", time: "3:22" },
      ],
    },
    {
      id: "polaroid-1",
      name: "Polaroid",
      tag: "Retro Film",
      accent: "#FE2A92",
      bgClass: "bg-[#18181b] text-white border-zinc-700",
      sampleTracks: [
        { title: "Summer Memories '24", artist: "Film Roll #01", plays: "ISO 400", time: "35mm" },
        { title: "Midnight City", artist: "M83", plays: "FRAME 01", time: "4:03" },
        { title: "Electric Feel", artist: "MGMT", plays: "FRAME 02", time: "3:49" },
        { title: "Sweater Weather", artist: "The Neighbourhood", plays: "FRAME 03", time: "4:00" },
        { title: "Kids", artist: "MGMT", plays: "FRAME 04", time: "5:02" },
      ],
    },
    {
      id: "note-1",
      name: "Note",
      tag: "Minimal Memo",
      accent: "#dfba5e",
      bgClass: "bg-[#fbf7ee] text-stone-800 border-amber-200",
      sampleTracks: [
        { title: "Heavy Rotation Notes", artist: "Pinned Memo", plays: "TODAY", time: "11:42 AM" },
        { title: "Golden Hour", artist: "JVKE", plays: "NOTE 1", time: "3:29" },
        { title: "Until I Found You", artist: "Stephen Sanchez", plays: "NOTE 2", time: "2:57" },
        { title: "Glimpse of Us", artist: "Joji", plays: "NOTE 3", time: "3:53" },
        { title: "Die For You", artist: "Joji", plays: "NOTE 4", time: "3:34" },
      ],
    },
  ];

  const current = mockTemplates[activeTab];

  return (
    <div className="relative mx-auto w-full max-w-4xl pt-6">
      {/* Template Tab Selector Pills */}
      <div className="flex flex-wrap justify-center items-center gap-2 mb-8 z-20 relative">
        {mockTemplates.map((tpl, idx) => {
          const isActive = activeTab === idx;
          return (
            <button
              key={tpl.id}
              onClick={() => {
                setActiveTab(idx);
                onSelectTemplate?.(tpl.id);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 ${
                isActive
                  ? "bg-white text-black font-semibold shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-105"
                  : "bg-white/[0.04] text-white/70 border border-white/10 hover:border-white/20 hover:text-white"
              }`}
            >
              <span>{tpl.name}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isActive ? "bg-black/10 text-black font-semibold" : "bg-white/10 text-white/60"
                }`}
              >
                {tpl.tag}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3D Perspective Stage */}
      <div className="relative perspective-1000 flex justify-center items-center py-4">
        {/* Ambient Radial Glow Behind Stage */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[360px] bg-[radial-gradient(circle,rgba(29,185,84,0.28)_0%,rgba(10,10,10,0)_72%)] blur-[100px] pointer-events-none" />

        {/* Floating 3D Tilted Card Container */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 30, rotateX: 30 }}
          animate={{ opacity: 1, y: 0, rotateX: 25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{
            rotateX: 12,
            y: -10,
            transition: { duration: 0.4, ease: "easeOut" },
          }}
          className="relative w-full max-w-[420px] md:max-w-[460px] cursor-pointer transform-3d select-none"
        >
          {/* Card Border Specular Glow Ring */}
          <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-b from-white/25 via-[#1DB954]/30 to-transparent opacity-80 blur-[1px]" />

          {/* Actual Card Body */}
          <div
            className={`relative rounded-3xl p-6 md:p-8 backdrop-blur-2xl border border-white/15 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)] ${current.bgClass}`}
          >
            {/* Top Card Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-5 border-current/15">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-[#1DB954] flex items-center justify-center text-black font-bold shadow-md">
                  <Disc3 className="w-5 h-5 animate-spin [animation-duration:8s]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-tight leading-none">
                    TEMPOTIFY TOP 5
                  </h4>
                  <p className="text-[11px] opacity-70 mt-1">
                    Last 6 Months • Spotify Verified
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-current/10">
                <Sparkles className="w-3.5 h-3.5 text-[#1DB954]" />
                <span>{current.name}</span>
              </div>
            </div>

            {/* Tracklist Items */}
            <div className="space-y-3">
              {current.sampleTracks.map((trk, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-xs py-1.5 px-2 rounded-lg bg-current/[0.04] hover:bg-current/[0.08] transition-colors"
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <span className="font-mono opacity-50 text-[11px] w-4">
                      0{i + 1}
                    </span>
                    <div className="truncate">
                      <p className="font-medium truncate">{trk.title}</p>
                      <p className="opacity-60 text-[10px] truncate">{trk.artist}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0 ml-3">
                    <span className="opacity-75 font-mono text-[10px]">
                      {trk.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Card Footer Bar */}
            <div className="mt-6 pt-4 border-t border-current/15 flex items-center justify-between text-[11px] opacity-70">
              <div className="flex items-center gap-1.5">
                <Music className="w-3.5 h-3.5" />
                <span>tempotify.app</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono">
                <Share2 className="w-3 h-3" />
                <span>HD EXPORT READY</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Indicator Below Showcase */}
      <div className="flex justify-center items-center gap-2 mt-4 text-xs text-white/40">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1DB954]/60 animate-pulse" />
        <span>Hover to tilt in 3D • Interactive Live Preview</span>
      </div>
    </div>
  );
}
