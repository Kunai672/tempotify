import React from "react";
import SpotifySVG from "@/components/svg/SpotifySVG";
import { Disc3 } from "lucide-react";
import dateFormat from "dateformat";

interface TemplateHeaderProps {
  volNo: number;
  className?: string;
}

export default function TemplateHeader({ volNo, className = "" }: TemplateHeaderProps) {
  return (
    <div className={`relative z-10 flex items-center justify-between pb-4 border-b border-white/[0.08] ${className}`}>
      <div className="flex items-center gap-2.5">
        <div className="h-7 w-7 rounded-full bg-[#1DB954] flex items-center justify-center text-black font-bold">
          <Disc3 className="w-4 h-4" />
        </div>
        <span className="font-bold text-sm tracking-widest text-white uppercase">
          Tempotify
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-white/70">
          {dateFormat(new Date(), "mmm dd, yyyy")}
        </span>
        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#1DB954]/10 border border-[#1DB954]/20 text-[#1DB954] font-semibold">
          VOL. {volNo}
        </span>
      </div>
    </div>
  );
}