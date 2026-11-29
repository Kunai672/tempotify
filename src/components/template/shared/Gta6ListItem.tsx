import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { league_spartan, poppins, poppins600 } from "@/public/fonts";

interface Gta6ListItemProps {
  item: TemplateItem;
  rank: number;
  headliner?: boolean;
  className?: string;
}

export default function Gta6ListItem({
  item,
  rank,
  headliner = false,
  className = "",
}: Gta6ListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(", ") || "Unknown Artist"
    : item.genres && item.genres.length > 0
      ? item.genres[0]
      : "Artist";
  const rankLabel = rank < 10 ? `0${rank}` : `${rank}`;

  if (headliner) {
    return (
      <div
        className={`relative flex items-center gap-3.5 p-3 rounded-xl bg-[#160728]/90 border-2 border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.28)] ${className}`}
      >
        <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-[#FF2E97]/70 bg-[#2A0B3D]">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#00F0FF] font-bold">
              VI
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <span
              className={`${poppins600.className} text-[9px] uppercase tracking-[0.25em] px-2 py-0.5 rounded bg-[#FF2E97] text-white`}
            >
              ● ON AIR • #01
            </span>
            {isTrack && item.duration && (
              <span className="font-mono text-[10px] text-[#00F0FF]">
                {item.duration}
              </span>
            )}
          </div>

          <p
            className={`${league_spartan.className} text-xl uppercase text-white truncate leading-tight`}
          >
            {item.name}
          </p>
          <p className={`${poppins.className} text-xs text-[#FFD166] truncate mt-0.5`}>
            {subtitle}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-xl overflow-hidden border border-[#FF2E97]/55 bg-[#19082E]/90 shadow-[0_4px_12px_rgba(0,0,0,0.45)] flex flex-col ${className}`}
    >
      <div className="relative w-full aspect-square bg-[#2A0B3D] overflow-hidden">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#FF2E97]/50 text-lg font-bold">
            VI
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#120421] to-transparent" />
        <span
          className={`${poppins600.className} absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[9px] font-mono leading-none bg-[#120421]/85 text-[#00F0FF] border border-[#00F0FF]/60`}
        >
          {rankLabel}
        </span>
      </div>

      <div className="p-2 bg-[#140624]">
        <p
          className={`${league_spartan.className} text-[12px] uppercase text-white truncate leading-tight`}
        >
          {item.name}
        </p>
        <p className={`${poppins.className} text-[9px] text-[#FF85C0] truncate mt-0.5`}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}
