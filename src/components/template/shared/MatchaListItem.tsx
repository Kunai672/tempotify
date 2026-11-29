import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { alice, fira_sans400 } from "@/public/fonts";

interface MatchaListItemProps {
  item: TemplateItem;
  rank: number;
  featured?: boolean;
  className?: string;
}

export default function MatchaListItem({
  item,
  rank,
  featured = false,
  className = "",
}: MatchaListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(", ") || "Unknown Artist"
    : item.genres && item.genres.length > 0
      ? item.genres.slice(0, 2).join(", ")
      : "Artist";
  const rankLabel = rank < 10 ? `0${rank}` : `${rank}`;

  if (featured) {
    return (
      <div
        className={`relative flex flex-col bg-[#FAF7EE] border border-[#4A6B41]/30 p-2.5 shadow-[0_2px_10px_rgba(45,71,41,0.06)] ${className}`}
      >
        {/* Delicate inner frame corner */}
        <div className="flex items-center justify-between mb-2">
          <span
            className={`${alice.className} text-xs tracking-[0.2em] text-[#C84B31] font-bold`}
          >
            NO. {rankLabel}
          </span>
          {isTrack && item.duration ? (
            <span className="font-mono text-[10px] text-[#6B7D65]">
              {item.duration}
            </span>
          ) : (
            <span className="text-[9px] uppercase tracking-[0.18em] text-[#6B7D65]">
              Harvest
            </span>
          )}
        </div>

        <div className="w-full aspect-square bg-[#E6E0CE] border border-[#4A6B41]/25 overflow-hidden mb-2.5">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#4A6B41]/40 text-2xl">
              茶
            </div>
          )}
        </div>

        <p
          className={`${alice.className} text-[15px] leading-tight text-[#1F2A1D] truncate`}
        >
          {item.name}
        </p>
        <p
          className={`${fira_sans400.className} text-[11px] text-[#5C6E58] truncate mt-0.5`}
        >
          {subtitle}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-2.5 py-2 px-2 bg-[#FAF7EE]/85 border-b border-dashed border-[#4A6B41]/35 ${className}`}
    >
      <span
        className={`${alice.className} w-5 text-[11px] text-[#4A6B41] font-bold shrink-0`}
      >
        {rankLabel}
      </span>

      <div className="w-9 h-9 bg-[#E6E0CE] border border-[#4A6B41]/25 overflow-hidden shrink-0">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#4A6B41]/40 text-xs">
            茶
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={`${alice.className} text-[13px] leading-tight text-[#1F2A1D] truncate`}
        >
          {item.name}
        </p>
        <p
          className={`${fira_sans400.className} text-[10px] text-[#5C6E58] truncate mt-0.5`}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
}
