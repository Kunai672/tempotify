import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { poppins, poppins600 } from "@/public/fonts";

interface HelloKittyListItemProps {
  item: TemplateItem;
  rank: number;
  featured?: boolean;
  className?: string;
}

const BADGE_COLORS = [
  "bg-[#E6002D] text-white",
  "bg-[#0057B8] text-white",
  "bg-[#FFD400] text-[#2B1B1E]",
];

export default function HelloKittyListItem({
  item,
  rank,
  featured = false,
  className = "",
}: HelloKittyListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(", ") || "Unknown Artist"
    : item.genres && item.genres.length > 0
      ? item.genres[0]
      : "Artist";

  const badgeStyle = BADGE_COLORS[(rank - 1) % BADGE_COLORS.length];

  if (featured) {
    return (
      <div
        className={`relative flex items-center gap-3.5 p-3 rounded-2xl bg-[#FFF6F8] border-[2.5px] border-[#2B1B1E] shadow-[4px_4px_0_#2B1B1E] ${className}`}
      >
        <div className="w-20 h-20 rounded-xl border-2 border-[#2B1B1E] overflow-hidden shrink-0 bg-[#FFE5EF]">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-2xl">
              ♥
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`${poppins600.className} px-2 py-0.5 rounded-full text-[10px] border-[1.5px] border-[#2B1B1E] bg-[#E6002D] text-white`}
            >
              #1 PICK
            </span>
            <span
              className={`${poppins600.className} px-2 py-0.5 rounded-full text-[10px] border-[1.5px] border-[#2B1B1E] bg-[#FFD400] text-[#2B1B1E]`}
            >
              ★ SUPER CUTE
            </span>
          </div>
          <p
            className={`${poppins600.className} text-lg text-[#2B1B1E] truncate leading-tight`}
          >
            {item.name}
          </p>
          <p className={`${poppins.className} text-xs text-[#6B4A52] truncate mt-0.5`}>
            {subtitle}
            {isTrack && item.duration ? ` • ${item.duration}` : ""}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col p-2 rounded-xl bg-white border-2 border-[#2B1B1E] shadow-[3px_3px_0_#2B1B1E] ${className}`}
    >
      <div className="relative w-full aspect-square rounded-lg border-[1.5px] border-[#2B1B1E] overflow-hidden bg-[#FFE5EF] mb-1.5">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-lg text-[#E6002D]">
            ♥
          </div>
        )}
        <span
          className={`${poppins600.className} absolute top-1 left-1 px-1.5 py-0.5 rounded-full text-[9px] leading-none border-[1.5px] border-[#2B1B1E] ${badgeStyle}`}
        >
          #{rank}
        </span>
      </div>

      <p
        className={`${poppins600.className} text-[11px] text-[#2B1B1E] truncate leading-tight`}
      >
        {item.name}
      </p>
      <p className={`${poppins.className} text-[9px] text-[#7A545E] truncate mt-0.5`}>
        {subtitle}
      </p>
    </div>
  );
}
