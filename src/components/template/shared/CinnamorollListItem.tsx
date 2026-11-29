import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { poppins, poppins600 } from "@/public/fonts";

interface CinnamorollListItemProps {
  item: TemplateItem;
  rank: number;
  podium?: boolean;
  className?: string;
}

export default function CinnamorollListItem({
  item,
  rank,
  podium = false,
  className = "",
}: CinnamorollListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(", ") || "Unknown Artist"
    : item.genres && item.genres.length > 0
      ? item.genres[0]
      : "Artist";

  if (podium) {
    const isFirst = rank === 1;
    return (
      <div
        className={`flex flex-col items-center text-center bg-white/95 rounded-[24px] border-2 ${
          isFirst
            ? "border-[#5BA3C7] p-2.5 shadow-[0_8px_20px_rgba(91,163,199,0.28)] -mt-3"
            : "border-[#9CD2EE] p-2 shadow-[0_4px_12px_rgba(91,163,199,0.16)] mt-2"
        } ${className}`}
      >
        {/* Rank cloud pill */}
        <span
          className={`${poppins600.className} px-2.5 py-0.5 rounded-full text-[10px] mb-1.5 ${
            isFirst
              ? "bg-[#FFF2B2] text-[#8B6514] border border-[#E6C85C]"
              : "bg-[#E6F4FC] text-[#4A90C2] border border-[#9CD2EE]"
          }`}
        >
          {isFirst ? "★ #1" : `#${rank}`}
        </span>

        {/* Circular sky-framed artwork */}
        <div
          className={`rounded-full overflow-hidden border-[3px] ${
            isFirst
              ? "w-20 h-20 border-[#FFB7CE]"
              : "w-16 h-16 border-[#BAE2F8]"
          } bg-[#E6F4FC] shrink-0 mb-1.5`}
        >
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#5BA3C7] text-lg">
              ☁
            </div>
          )}
        </div>

        <p
          className={`${poppins600.className} text-[11px] text-[#2B465E] truncate w-full leading-tight`}
        >
          {item.name}
        </p>
        <p
          className={`${poppins.className} text-[9px] text-[#6B8EA8] truncate w-full mt-0.5`}
        >
          {subtitle}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-3 py-1.5 px-3.5 rounded-full bg-white/90 border border-[#9CD2EE] shadow-[0_2px_8px_rgba(91,163,199,0.12)] ${className}`}
    >
      <span
        className={`${poppins600.className} w-6 h-6 rounded-full bg-[#E6F4FC] text-[#4A90C2] text-[11px] flex items-center justify-center shrink-0`}
      >
        {rank}
      </span>

      <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#BAE2F8] bg-[#E6F4FC] shrink-0">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-[#5BA3C7]">
            ☁
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={`${poppins600.className} text-[13px] text-[#2B465E] truncate leading-tight`}
        >
          {item.name}
        </p>
        <p className={`${poppins.className} text-[10px] text-[#6B8EA8] truncate`}>
          {subtitle}
        </p>
      </div>

      {isTrack && item.duration ? (
        <span className="font-mono text-[10px] text-[#5BA3C7] shrink-0 pr-1">
          {item.duration}
        </span>
      ) : (
        <span className="text-xs text-[#FFB7CE] shrink-0 pr-1">✦</span>
      )}
    </div>
  );
}
