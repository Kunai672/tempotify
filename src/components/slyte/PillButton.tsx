"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface PillButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "glass" | "white" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  glow?: boolean;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export default function PillButton({
  children,
  variant = "primary",
  size = "md",
  href,
  icon,
  iconPosition = "left",
  glow = false,
  className = "",
  onClick,
  disabled,
  type = "button",
}: PillButtonProps) {
  const sizeStyles = {
    sm: "px-4 py-1.5 text-xs gap-1.5",
    md: "px-6 py-2.5 text-sm gap-2",
    lg: "px-7 py-3.5 text-sm sm:text-base gap-2.5",
  };

  const variantStyles = {
    primary:
      "bg-[#1DB954] text-black font-semibold hover:bg-[#1ed760] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
    glass:
      "bg-white/[0.04] text-white/90 border border-white/10 backdrop-blur-md hover:bg-white/[0.08] hover:border-white/20 hover:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
    white:
      "bg-white text-black font-semibold hover:bg-white/90 shadow-[0_0_25px_rgba(255,255,255,0.2)]",
    ghost:
      "bg-transparent text-white/70 hover:text-white hover:bg-white/[0.04]",
  };

  const glowEffect = glow
    ? "shadow-[0_0_30px_rgba(29,185,84,0.3)] hover:shadow-[0_0_40px_rgba(29,185,84,0.5)]"
    : "";

  const baseClasses = `group relative overflow-hidden inline-flex items-center justify-center rounded-full font-medium transition-colors duration-200 cursor-pointer select-none tracking-tight ${sizeStyles[size]} ${variantStyles[variant]} ${glowEffect} ${className}`;

  const content = (
    <>
      {/* Subtle hover sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      {icon && iconPosition === "left" && (
        <span className="relative z-10 shrink-0">{icon}</span>
      )}
      <span className="relative z-10">{children}</span>
      {icon && iconPosition === "right" && (
        <span className="relative z-10 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="inline-block"
      >
        <Link href={href} className={baseClasses}>
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={baseClasses}
    >
      {content}
    </motion.button>
  );
}
