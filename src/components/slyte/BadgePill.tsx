import React from "react";

interface BadgePillProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export default function BadgePill({
  children,
  icon,
  className = "",
}: BadgePillProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md text-xs font-medium text-white/80 shadow-[0_0_20px_rgba(29,185,84,0.1)] transition-all hover:border-[#1DB954]/40 hover:text-white ${className}`}
    >
      {icon ? (
        icon
      ) : (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1DB954] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1DB954]"></span>
        </span>
      )}
      <span className="tracking-tight">{children}</span>
    </div>
  );
}
