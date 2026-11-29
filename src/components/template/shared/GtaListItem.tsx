import React from "react";
import { TemplateItem } from "../types/TemplateItem";

interface GtaListItemProps {
  item: TemplateItem;
  rank: number;
  accent?: string;
  className?: string;
}

export default function GtaListItem({
  item,
  rank,
  accent = "#ff6b9d",
  className = "",
}: GtaListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(", ") || "Unknown Artist"
    : item.genres && item.genres.length > 0
      ? item.genres.map((g) => g.charAt(0).toUpperCase() + g.slice(1)).join(", ")
      : "Unknown Genre";

  return (
    <div
      className={`flex items-center gap-3 py-2 px-3 rounded-lg bg-black/40 border ${className}`}
      style={{ borderColor: `${accent}55` }}
    >
      <span
        className="w-8 text-center font-mono text-xs font-bold"
        style={{ color: accent }}
      >
        {rank < 10 ? `0${rank}` : rank}
      </span>
      <div className="w-10 h-10 rounded overflow-hidden shrink-0 border border-white/10">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-white/10" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm text-white truncate">{item.name}</p>
        <p className="text-xs text-white/60 truncate">{subtitle}</p>
      </div>
      {isTrack && item.duration && (
        <p className="text-xs font-mono whitespace-nowrap" style={{ color: `${accent}cc` }}>
          {item.duration}
        </p>
      )}
    </div>
  );
}
