import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { roboto400 } from "@/public/fonts";

interface HelloKittyListItemProps {
  item: TemplateItem;
  rank: number;
  className?: string;
}

export default function HelloKittyListItem({ item, rank, className = "" }: HelloKittyListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(", ") || "No artist"
    : item.genres && item.genres.length > 0
      ? `Genres: ${item.genres.join(", ")}`
      : "Artist";

  return (
    <div className={`flex items-center gap-3 p-2.5 rounded-2xl bg-white/80 border border-[#FFB3C6]/60 shadow-sm ${className}`}>
      <span className="w-8 text-center font-bold text-sm text-[#FF2E88]">{rank}</span>
      {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="w-10 h-10 rounded-full object-cover shrink-0 border-2 border-[#FF2E88]/30" />}
      <div className="truncate">
        <p className="font-semibold text-sm text-[#4A1F2A] truncate max-w-[270px]">
          {item.name}
        </p>
        <p className="text-xs text-[#9E5B72] truncate">{subtitle}</p>
      </div>
      {isTrack && item.duration && (
        <span className="shrink-0 pl-2 font-mono text-[11px] text-[#C46A88]">
          {item.duration}
        </span>
      )}
    </div>
  );
}
