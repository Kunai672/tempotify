import React from "react";

interface AmbientGlowProps {
  className?: string;
  color?: "emerald" | "subtle" | "mixed";
  size?: "sm" | "md" | "lg" | "xl";
}

export default function AmbientGlow({
  className = "",
  color = "emerald",
  size = "lg",
}: AmbientGlowProps) {
  const sizeClasses = {
    sm: "w-64 h-64 blur-[80px]",
    md: "w-96 h-96 blur-[100px]",
    lg: "w-[500px] h-[500px] blur-[130px]",
    xl: "w-[750px] h-[650px] blur-[160px]",
  };

  const colorClasses = {
    emerald: "bg-[radial-gradient(circle,rgba(29,185,84,0.18)_0%,rgba(10,10,10,0)_70%)]",
    subtle: "bg-[radial-gradient(circle,rgba(255,255,255,0.08)_0%,rgba(10,10,10,0)_70%)]",
    mixed: "bg-[radial-gradient(circle,rgba(29,185,84,0.14)_0%,rgba(30,144,255,0.05)_40%,rgba(10,10,10,0)_75%)]",
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
    />
  );
}
