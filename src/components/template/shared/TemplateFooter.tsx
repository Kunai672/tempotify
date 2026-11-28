import React from "react";
import SpotifySVG from "@/components/svg/SpotifySVG";

interface TemplateFooterProps {
  className?: string;
}

export default function TemplateFooter({ className = "" }: TemplateFooterProps) {
  return (
    <div className={`relative z-10 pt-4 mt-auto border-t border-white/[0.08] flex items-center justify-between text-xs text-white/60 ${className}`}>
      <div className="flex items-center gap-2">
        <SpotifySVG width={84} height={25} fill="#1DB954" />
      </div>
      <span className="font-mono text-[11px] text-white/50">
        tempotify.app
      </span>
    </div>
  );
}