"use client";
import React from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowOnHover?: boolean;
  tiltOnHover?: boolean;
  onClick?: () => void;
}

export default function GlassCard({
  children,
  className = "",
  glowOnHover = true,
  tiltOnHover = false,
  onClick,
}: GlassCardProps) {
  const hoverProps = tiltOnHover
    ? {
        whileHover: { y: -4, transition: { duration: 0.25, ease: "easeOut" } },
      }
    : {};

  return (
    <motion.div
      {...hoverProps}
      onClick={onClick}
      className={`group relative rounded-2xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-xl p-6 transition-all duration-300 ${
        glowOnHover
          ? "hover:border-[#1DB954]/30 hover:bg-white/[0.045] hover:shadow-[0_12px_40px_-10px_rgba(29,185,84,0.12)]"
          : "hover:border-white/15"
      } ${className}`}
    >
      {/* Subtle top rim specular highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent rounded-t-2xl" />
      {children}
    </motion.div>
  );
}
