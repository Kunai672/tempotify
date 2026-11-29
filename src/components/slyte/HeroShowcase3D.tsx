"use client";
import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Disc3 } from "lucide-react";
import SpotifySVG from "../svg/SpotifySVG";

interface HeroShowcase3DProps {
  onSelectTemplate?: (id: string) => void;
}

const mockTemplates = [
  {
    id: "onyx-1",
    name: "Onyx Glass",
    tag: "Dark",
    bgClass: "bg-[#0c0d0e]/95 border-white/15 text-white",
    headerTitle: "My Top 10 Tracks",
    timeRange: "Last 6 Months",
    sampleTracks: [
      { title: "Track 01", subtitle: "Artist Name", right: "3:20" },
      { title: "Track 02", subtitle: "Artist Name", right: "3:50" },
      { title: "Track 03", subtitle: "Artist Name", right: "2:47" },
      { title: "Track 04", subtitle: "Artist Name", right: "2:54" },
      { title: "Track 05", subtitle: "Artist Name", right: "2:58" },
    ],
  },
  {
    id: "newspaper-1",
    name: "Newspaper",
    tag: "Editorial",
    bgClass: "bg-[#f4efe6] text-black border-stone-300",
    headerTitle: "Tempotify News",
    timeRange: "Last Year",
    sampleTracks: [
      { title: "My Top 10 Artists", subtitle: "Front Page Edition", right: "VOL. 1" },
      { title: "Artist 01", subtitle: "Indie Rock, Alternative", right: "01" },
      { title: "Artist 02", subtitle: "Pop, Synth-pop", right: "02" },
      { title: "Artist 03", subtitle: "R&B, Soul", right: "03" },
      { title: "Artist 04", subtitle: "Hip-Hop, Rap", right: "04" },
    ],
  },
  {
    id: "polaroid-1",
    name: "Polaroid",
    tag: "Photo Grid",
    bgClass: "bg-[#e5e7eb] text-black border-zinc-300",
    headerTitle: "My Top 10 Tracks...",
    timeRange: "(Last Month)",
    sampleTracks: [
      { title: "Frame 01", subtitle: "Album Artwork + Title", right: "01" },
      { title: "Frame 02", subtitle: "Album Artwork + Title", right: "02" },
      { title: "Frame 03", subtitle: "Album Artwork + Title", right: "03" },
      { title: "Frame 04", subtitle: "Album Artwork + Title", right: "04" },
      { title: "Frame 05", subtitle: "Album Artwork + Title", right: "05" },
    ],
  },
  {
    id: "note-1",
    name: "Note",
    tag: "Memo",
    bgClass: "bg-[#F9F9F9] text-stone-900 border-amber-200/80",
    headerTitle: "My Top 10 Tracks",
    timeRange: "Last 6 Months",
    sampleTracks: [
      { title: "Track 01", subtitle: "Artist Name", right: "3:29" },
      { title: "Track 02", subtitle: "Artist Name", right: "2:57" },
      { title: "Track 03", subtitle: "Artist Name", right: "3:53" },
      { title: "Track 04", subtitle: "Artist Name", right: "3:34" },
      { title: "Track 05", subtitle: "Artist Name", right: "4:12" },
    ],
  },
  {
    id: "pink-1",
    name: "Hot Pink",
    tag: "Bubbly",
    bgClass: "bg-[#FFF0CC] text-[#1f2937] border-[#FE2A92]/40",
    headerTitle: "My Top 10 Artists",
    timeRange: "Last Month",
    sampleTracks: [
      { title: "Artist 01", subtitle: "Pop, Dance", right: "01" },
      { title: "Artist 02", subtitle: "Indie Pop", right: "02" },
      { title: "Artist 03", subtitle: "R&B", right: "03" },
      { title: "Artist 04", subtitle: "Electronic", right: "04" },
      { title: "Artist 05", subtitle: "Alternative", right: "05" },
    ],
  },
  {
    id: "matcha-1",
    name: "Matcha",
    tag: "Zen",
    bgClass: "bg-[#F4F1E8] text-[#2C3A2C] border-[#6B8F71]/40",
    headerTitle: "Tea Room Sessions",
    timeRange: "Last Year",
    sampleTracks: [
      { title: "Track 01", subtitle: "Artist Name", right: "3:20" },
      { title: "Track 02", subtitle: "Artist Name", right: "3:50" },
      { title: "Track 03", subtitle: "Artist Name", right: "2:47" },
    ],
  },
  {
    id: "hello-kitty-1",
    name: "Hello Kitty",
    tag: "Sanrio",
    bgClass: "bg-[#FFE5EF] text-[#4A1F2A] border-[#FF2E88]/40",
    headerTitle: "My Top 10 Tracks",
    timeRange: "Last Year",
    sampleTracks: [
      { title: "Track 01", subtitle: "Artist Name", right: "3:20" },
      { title: "Track 02", subtitle: "Artist Name", right: "3:50" },
      { title: "Track 03", subtitle: "Artist Name", right: "2:47" },
    ],
  },
  {
    id: "kuromi-1",
    name: "Kuromi",
    tag: "Gothic",
    bgClass: "bg-[#0E0A12] text-[#E0D0E0] border-[#9B59B6]/40",
    headerTitle: "Midnight Mischief",
    timeRange: "Last Year",
    sampleTracks: [
      { title: "Track 01", subtitle: "Artist Name", right: "3:20" },
      { title: "Track 02", subtitle: "Artist Name", right: "3:50" },
      { title: "Track 03", subtitle: "Artist Name", right: "2:47" },
    ],
  },
  {
    id: "cinnamoroll-1",
    name: "Cinnamoroll",
    tag: "Fluffy",
    bgClass: "bg-[#E8F4FA] text-[#3A4A5A] border-[#87CEEB]/40",
    headerTitle: "Cloud Sessions",
    timeRange: "Last Year",
    sampleTracks: [
      { title: "Track 01", subtitle: "Artist Name", right: "3:20" },
      { title: "Track 02", subtitle: "Artist Name", right: "3:50" },
      { title: "Track 03", subtitle: "Artist Name", right: "2:47" },
    ],
  },
  {
    id: "gta-6-1",
    name: "GTA 6",
    tag: "Vice City",
    bgClass: "bg-[#0B0413] text-white border-[#FF2E97]/40",
    headerTitle: "Vice City Nights",
    timeRange: "Last Year",
    sampleTracks: [
      { title: "Track 01", subtitle: "Artist Name", right: "3:20" },
      { title: "Track 02", subtitle: "Artist Name", right: "3:50" },
      { title: "Track 03", subtitle: "Artist Name", right: "2:47" },
    ],
  },
  {
    id: "gta-5-1",
    name: "GTA 5",
    tag: "Los Santos",
    bgClass: "bg-[#0A0F0A] text-[#E8E8E8] border-[#8CC63F]/40",
    headerTitle: "My Top 10 Tracks",
    timeRange: "Last Year",
    sampleTracks: [
      { title: "Track 01", subtitle: "Artist Name", right: "3:20" },
      { title: "Track 02", subtitle: "Artist Name", right: "3:50" },
      { title: "Track 03", subtitle: "Artist Name", right: "2:47" },
    ],
  },
  {
    id: "street-1",
    name: "Street",
    tag: "Urban",
    bgClass: "bg-[#0A0A0A] text-[#EDEDED] border-[#8CC63F]/40",
    headerTitle: "Street Vibes",
    timeRange: "Last Year",
    sampleTracks: [
      { title: "Track 01", subtitle: "Artist Name", right: "3:20" },
      { title: "Track 02", subtitle: "Artist Name", right: "3:50" },
      { title: "Track 03", subtitle: "Artist Name", right: "2:47" },
    ],
  },
];

export default function HeroShowcase3D({ onSelectTemplate }: HeroShowcase3DProps) {
  const [activeTab, setActiveTab] = useState<number>(0);
  const stageRef = useRef<HTMLDivElement>(null);

  // Scroll-linked 3D perspective flattening (Slyte-style)
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center start"],
  });
  const scrollRotateX = useTransform(scrollYProgress, [0, 0.55, 1], [24, 6, 0]);
  const scrollScale = useTransform(scrollYProgress, [0, 0.55, 1], [0.95, 1, 1.02]);

  // Pointer-driven subtle 3D tilt
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 24,
  });
  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const current = mockTemplates[activeTab];

  return (
    <div ref={stageRef} className="relative mx-auto w-full max-w-4xl pt-4">
      {/* Template Switcher with animated layoutId pill */}
      <div className="flex flex-wrap justify-center items-center gap-1.5 mb-8 z-20 relative p-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md w-fit mx-auto">
        {mockTemplates.map((tpl, idx) => {
          const isActive = activeTab === idx;
          return (
            <button
              key={tpl.id}
              onClick={() => {
                setActiveTab(idx);
                onSelectTemplate?.(tpl.id);
              }}
              className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${
                isActive ? "text-black" : "text-white/65 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeHeroTab"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.25)]"
                />
              )}
              <span className="relative z-10 font-semibold">{tpl.name}</span>
              <span
                className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded-full hidden sm:inline-block ${
                  isActive
                    ? "bg-black/10 text-black/80"
                    : "bg-white/[0.07] text-white/50"
                }`}
              >
                {tpl.tag}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3D Perspective Stage */}
      <div
        className="relative perspective-1000 flex justify-center items-center py-4"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Breathing Ambient Radial Glow */}
        <motion.div
          animate={{
            scale: [1, 1.07, 1],
            opacity: [0.5, 0.75, 0.5],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[340px] bg-[radial-gradient(circle,rgba(29,185,84,0.26)_0%,rgba(10,10,10,0)_70%)] blur-[90px] pointer-events-none"
        />

        {/* Scroll + Pointer 3D Wrapper */}
        <motion.div
          style={{
            rotateX: scrollRotateX,
            scale: scrollScale,
            transformStyle: "preserve-3d",
          }}
          className="w-full max-w-[420px] md:max-w-[450px]"
        >
          <motion.div
            style={{
              rotateX: tiltX,
              rotateY: tiltY,
              transformStyle: "preserve-3d",
            }}
            className="relative cursor-pointer select-none"
          >
            {/* Outer Animated Rim Light */}
            <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-b from-white/30 via-[#1DB954]/30 to-transparent opacity-80 blur-[0.5px]" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className={`relative rounded-3xl p-6 md:p-7 border shadow-[0_35px_80px_-20px_rgba(0,0,0,0.85)] ${current.bgClass}`}
              >
                {/* Header */}
                <div className="flex items-center justify-between border-b pb-4 mb-5 border-current/15">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-[#1DB954] flex items-center justify-center text-black font-bold shadow-md">
                      <Disc3 className="w-5 h-5 animate-spin [animation-duration:8s]" />
                    </div>
                    <div className="text-left">
                      <h4 className="font-bold text-sm tracking-tight leading-none">
                        {current.headerTitle}
                      </h4>
                      <p className="text-[11px] opacity-65 mt-1">
                        {current.timeRange}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-current/10 font-medium">
                    9:16 JPEG
                  </span>
                </div>

                {/* Sample List */}
                <div className="space-y-2.5">
                  {current.sampleTracks.map((trk, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.25 }}
                      className="flex items-center justify-between text-xs py-2 px-2.5 rounded-xl bg-current/[0.04]"
                    >
                      <div className="flex items-center gap-2.5 overflow-hidden text-left">
                        <span className="font-mono opacity-50 text-[11px] w-4">
                          0{i + 1}
                        </span>
                        <div className="truncate">
                          <p className="font-semibold truncate">{trk.title}</p>
                          <p className="opacity-60 text-[10px] truncate">
                            {trk.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="opacity-60 font-mono text-[10px] shrink-0 ml-3">
                        {trk.right}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Footer */}
                <div className="mt-6 pt-4 border-t border-current/15 flex items-center justify-between text-[11px] opacity-70">
                  <SpotifySVG width={74} height={22} fill="currentColor" />
                  <span className="font-mono">tempotify.app</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
