import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { league_spartan, roboto400 } from "@/public/fonts";

interface Gta5ListItemProps {
  item: TemplateItem;
  rank: number;
  target?: boolean;
  className?: string;
}

export default function Gta5ListItem({
  item,
  rank,
  target = false,
  className = "",
}: Gta5ListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(", ") || "Unknown Artist"
    : item.genres && item.genres.length > 0
      ? item.genres.slice(0, 2).join(", ")
      : "Artist";
  const rankLabel = rank < 10 ? `0${rank}` : `${rank}`;

  if (target) {
    return (
      <div
        className={`relative bg-[#141D15] border border-[#56A832]/60 p-2.5 flex flex-col ${className}`}
      >
        {/* Tactical corner brackets */}
        <span className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#F2B705]" />
        <span className="pointer-events-none absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#F2B705]" />
        <span className="pointer-events-none absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#F2B705]" />
        <span className="pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#F2B705]" />

        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest bg-[#56A832] text-[#0A0F0A] px-1.5 py-0.5">
            TARGET {rankLabel}
          </span>
          {isTrack && item.duration ? (
            <span className="font-mono text-[10px] text-[#F2B705]">
              {item.duration}
            </span>
          ) : (
            <span className="font-mono text-[10px] text-[#7ED957]">
              $$$
            </span>
          )}
        </div>

        <div className="w-full aspect-square bg-[#0A0F0A] border border-white/15 overflow-hidden mb-2">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-mono text-[#56A832]">
              $
            </div>
          )}
        </div>

        <p
          className={`${league_spartan.className} text-base uppercase text-[#F4F4F0] truncate leading-tight`}
        >
          {item.name}
        </p>
        <p className={`${roboto400.className} text-[11px] text-[#9EB59E] truncate mt-0.5`}>
          {subtitle}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-2 py-1.5 px-2 bg-[#131B14] border-l-2 border-[#56A832] border-y border-r border-white/10 ${className}`}
    >
      <span className="font-mono text-[11px] font-bold text-[#F2B705] w-5 shrink-0">
        {rankLabel}
      </span>

      <div className="w-9 h-9 bg-[#0A0F0A] border border-white/15 overflow-hidden shrink-0">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[#56A832]">
            $
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={`${league_spartan.className} text-[13px] uppercase text-[#F4F4F0] truncate leading-tight`}
        >
          {item.name}
        </p>
        <p className={`${roboto400.className} text-[10px] text-[#9EB59E] truncate`}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}
