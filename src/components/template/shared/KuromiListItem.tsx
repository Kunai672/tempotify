import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { roboto400 } from "@/public/fonts";

interface KuromiListItemProps {
  item: TemplateItem;
  rank: number;
  className?: string;
}

export default function KuromiListItem({ item, rank, className = "" }: KuromiListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(", ") || "No artist"
    : item.genres && item.genres.length > 0
      ? `Genres: ${item.genres.join(", ")}`
      : "Artist";

  return (
    <div className={`flex items-center gap-3 p-2.5 rounded-xl bg-[#1A1A1A]/90 border border-[#9B59B6]/40 shadow-lg ${className}`}>
      <span className="w-8 text-center font-bold text-sm text-[#9B59B6]">{rank}</span>
      {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="w-10 h-10 rounded-full object-cover shrink-0 border-2 border-[#9B59B6]/50" />}
      <div className="truncate">
        <p className="font-semibold text-sm text-[#E0D0E0] truncate max-w-[270px]">
          {item.name}
        </p>
        <p className="text-xs text-[#8B7A8B] truncate">{subtitle}</p>
      </div>
      {isTrack && item.duration && (
        <span className="shrink-0 pl-2 font-mono text-[11px] text-[#7A5A8A]">
          {item.duration}
        </span>
      )}
    </div>
  );
}