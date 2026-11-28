import React from "react";
import Link from "next/link";

interface PillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "glass" | "white" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  glow?: boolean;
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
  ...props
}: PillButtonProps) {
  const sizeStyles = {
    sm: "px-4 py-1.5 text-xs gap-1.5",
    md: "px-6 py-2.5 text-sm gap-2",
    lg: "px-8 py-3.5 text-base gap-2.5",
  };

  const variantStyles = {
    primary:
      "bg-[#1DB954] text-black font-semibold hover:bg-[#1ed760] hover:shadow-[0_0_25px_rgba(29,185,84,0.4)] active:scale-[0.98]",
    glass:
      "bg-white/[0.04] text-white/90 border border-white/10 backdrop-blur-md hover:bg-white/[0.08] hover:border-white/20 hover:text-white active:scale-[0.98]",
    white:
      "bg-white text-black font-semibold hover:bg-white/90 hover:shadow-[0_0_25px_rgba(255,255,255,0.3)] active:scale-[0.98]",
    ghost:
      "bg-transparent text-white/70 hover:text-white hover:bg-white/[0.04] active:scale-[0.98]",
  };

  const glowEffect = glow
    ? "shadow-[0_0_30px_rgba(29,185,84,0.35)] hover:shadow-[0_0_40px_rgba(29,185,84,0.55)]"
    : "";

  const baseClasses = `inline-flex items-center justify-center rounded-full font-medium transition-all duration-200 cursor-pointer select-none tracking-tight ${sizeStyles[size]} ${variantStyles[variant]} ${glowEffect} ${className}`;

  const content = (
    <>
      {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={baseClasses} {...props}>
      {content}
    </button>
  );
}
