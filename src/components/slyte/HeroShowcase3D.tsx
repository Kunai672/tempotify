"use client";
import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { templateRegistry } from "@/components/template/TemplateRegistry";
import ScaledTemplatePreview from "@/components/template/ScaledTemplatePreview";

interface HeroShowcase3DProps {
  onSelectTemplate?: (id: string) => void;
}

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

  const current = templateRegistry[activeTab] || templateRegistry[0];

  return (
    <div ref={stageRef} className="relative mx-auto w-full max-w-5xl pt-4">
      {/* Template Switcher with animated layoutId pill */}
      <div className="flex flex-wrap justify-center items-center gap-1.5 mb-8 z-20 relative p-1.5 rounded-2xl sm:rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md w-fit mx-auto">
        {templateRegistry.map((tpl, idx) => {
          const isActive = activeTab === idx;
          return (
            <button
              key={tpl.id}
              onClick={() => {
                setActiveTab(idx);
                onSelectTemplate?.(tpl.id);
              }}
              className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${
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
              <span className="relative z-10 font-semibold">{tpl.title}</span>
              {tpl.tags[0] && (
                <span
                  className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded-full hidden md:inline-block ${
                    isActive
                      ? "bg-black/10 text-black/80"
                      : "bg-white/[0.07] text-white/50"
                  }`}
                >
                  {tpl.tags[0]}
                </span>
              )}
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
          className="w-full max-w-[290px] sm:max-w-[330px]"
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
                className="relative rounded-3xl overflow-hidden border border-white/15 shadow-[0_35px_80px_-20px_rgba(0,0,0,0.85)] bg-[#0a0a0a]"
              >
                <ScaledTemplatePreview
                  templateId={current.id}
                  className="aspect-[9/16]"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
