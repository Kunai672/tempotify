import React from "react";
import { TemplateItem } from "../types/TemplateItem";

interface StreetListItemProps {
  item: TemplateItem;
  rank: number;
  className?: string;
}

export default function StreetListItem({ item, rank, className = "" }: StreetListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(", ") || "Unknown Artist"
    : item.genres && item.genres.length > 0
      ? item.genres.map((g) => g.charAt(0).toUpperCase() + g.slice(1)).join(", ")
      : "Unknown Genre";

  return (
    <div
      className={`flex items-center gap-3 py-2 px-3 bg-[#141414] border-l-4 border-[#8CC63F] ${className}`}
    >
      <span className="w-8 text-center font-mono text-xs font-black text-[#8CC63F]">
        {rank < 10 ? `0${rank}` : rank}
      </span>
      <div className="w-10 h-10 overflow-hidden shrink-0 border border-white/10">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-white/10" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-black uppercase text-sm text-white truncate tracking-wide">{item.name}</p>
        <p className="text-xs text-white/50 truncate uppercase tracking-widest">{subtitle}</p>
      </div>
      {isTrack && item.duration && (
        <p className="text-xs font-mono whitespace-nowrap text-[#8CC63F]">{item.duration}</p>
      )}
    </div>
  );
}
