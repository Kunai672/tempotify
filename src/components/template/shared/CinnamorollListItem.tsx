import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { roboto400 } from "@/public/fonts";

interface CinnamorollListItemProps {
  item: TemplateItem;
  rank: number;
  className?: string;
}

export default function CinnamorollListItem({ item, rank, className = "" }: CinnamorollListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(", ") || "No artist"
    : item.genres && item.genres.length > 0
      ? `Genres: ${item.genres.join(", ")}`
      : "Artist";

  return (
    <div className={`flex items-center gap-3 p-2.5 rounded-xl bg-white/70 border border-[#87CEEB]/40 shadow-sm ${className}`}>
      <span className="w-8 text-center font-bold text-sm text-[#5BA3C7]">{rank}</span>
      {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="w-10 h-10 rounded-full object-cover shrink-0 border-2 border-[#87CEEB]/40" />}
      <div className="truncate">
        <p className="font-semibold text-sm text-[#3A4A5A] truncate max-w-[270px]">
          {item.name}
        </p>
        <p className="text-xs text-[#6B8A9E] truncate">{subtitle}</p>
      </div>
      {isTrack && item.duration && (
        <span className="shrink-0 pl-2 font-mono text-[11px] text-[#7AAFC4]">
          {item.duration}
        </span>
      )}
    </div>
  );
}