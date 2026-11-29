import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { roboto400 } from "@/public/fonts";

interface MatchaListItemProps {
  item: TemplateItem;
  rank: number;
  className?: string;
}

export default function MatchaListItem({ item, rank, className = "" }: MatchaListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(", ") || "No artist"
    : item.genres && item.genres.length > 0
      ? `Genres: ${item.genres.join(", ")}`
      : "Artist";

  return (
    <div className={`flex items-center gap-3 p-2.5 rounded-xl bg-[#6B8F71]/10 border border-[#6B8F71]/20 ${className}`}>
      <span className="w-8 text-center font-serif text-sm text-[#6B8F71] font-semibold">
        {rank}
      </span>
      {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="w-10 h-10 rounded-lg object-cover shrink-0 border border-[#6B8F71]/20" />}
      <div className="truncate">
        <p className="font-semibold text-sm text-[#2C3A2C] truncate max-w-[270px]">
          {item.name}
        </p>
        <p className="text-xs text-[#5A6B52] truncate">{subtitle}</p>
      </div>
      {isTrack && item.duration && (
        <span className="shrink-0 pl-2 font-mono text-[11px] text-[#7A8B6E]">
          {item.duration}
        </span>
      )}
    </div>
  );
}
