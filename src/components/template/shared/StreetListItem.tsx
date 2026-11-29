import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { league_spartan, roboto400 } from "@/public/fonts";

interface StreetListItemProps {
  item: TemplateItem;
  rank: number;
  lookbook?: boolean;
  className?: string;
}

export default function StreetListItem({
  item,
  rank,
  lookbook = false,
  className = "",
}: StreetListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(", ") || "Unknown Artist"
    : item.genres && item.genres.length > 0
      ? item.genres[0]
      : "Artist";
  const rankLabel = rank < 10 ? `0${rank}` : `${rank}`;

  if (lookbook) {
    const isGrail = rank === 1;
    return (
      <div
        className={`relative border-2 border-[#101010] bg-white p-2 flex flex-col ${
          isGrail ? "shadow-[4px_4px_0_#FF4D00]" : "shadow-[3px_3px_0_#101010]"
        } ${className}`}
      >
        <div className="flex items-center justify-between mb-1.5">
          <span
            className={`${league_spartan.className} text-xs px-1.5 py-0.5 leading-none ${
              isGrail
                ? "bg-[#FF4D00] text-white"
                : "bg-[#101010] text-[#E8FF00]"
            }`}
          >
            {isGrail ? `01 // "GRAIL"` : rankLabel}
          </span>
          {isTrack && item.duration && (
            <span className="font-mono text-[9px] text-[#6E6E68]">
              {item.duration}
            </span>
          )}
        </div>

        <div
          className={`w-full ${
            isGrail ? "aspect-square" : "h-24"
          } bg-[#101010] border border-[#101010] overflow-hidden mb-1.5`}
        >
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-mono text-white text-sm">
              {"//"}
            </div>
          )}
        </div>

        <p
          className={`${league_spartan.className} text-[13px] uppercase text-[#101010] truncate leading-tight`}
        >
          {item.name}
        </p>
        <p className={`${roboto400.className} text-[10px] text-[#6E6E68] truncate`}>
          {subtitle}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-2 py-1.5 px-2 bg-white border border-[#101010] ${className}`}
    >
      <span className="font-mono text-[11px] font-bold text-[#FF4D00] w-5 shrink-0">
        {rankLabel}
      </span>

      <div className="w-8 h-8 bg-[#101010] border border-[#101010] overflow-hidden shrink-0">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-mono text-white text-[10px]">
            {"//"}
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={`${league_spartan.className} text-[12px] uppercase text-[#101010] truncate leading-tight`}
        >
          {item.name}
        </p>
        <p className={`${roboto400.className} text-[9px] text-[#6E6E68] truncate uppercase`}>
          {subtitle}
        </p>
      </div>

      {isTrack && item.duration ? (
        <span className="font-mono text-[9px] text-[#101010] bg-[#E8FF00] px-1 py-0.5 shrink-0">
          {item.duration}
        </span>
      ) : (
        <span className="font-mono text-[9px] text-[#101010] shrink-0">↗</span>
      )}
    </div>
  );
}
