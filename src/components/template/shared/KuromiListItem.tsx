import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { league_spartan, roboto400, roboto700_italic } from "@/public/fonts";

interface KuromiListItemProps {
  item: TemplateItem;
  rank: number;
  featured?: boolean;
  className?: string;
}

export default function KuromiListItem({
  item,
  rank,
  featured = false,
  className = "",
}: KuromiListItemProps) {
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
        className={`relative flex items-center gap-3.5 p-3 bg-[#171120] border-2 border-[#FF2E93] shadow-[5px_5px_0_#FF2E93] -rotate-1 ${className}`}
      >
        {/* Pink masking tape strip on top */}
        <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-4 bg-[#FF2E93]/90 rotate-1 flex items-center justify-center">
          <span className="text-[8px] font-mono font-bold uppercase tracking-[0.2em] text-black">
            NO. 01
          </span>
        </div>

        <div className="w-20 h-20 border-2 border-[#F5EFFA] overflow-hidden shrink-0 bg-[#0C0910]">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#FF2E93] text-2xl">
              ☠
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#C084FC] mb-0.5">
            ★ MAIN OBSESSION
          </p>
          <p
            className={`${league_spartan.className} text-xl uppercase text-[#F5EFFA] truncate leading-tight`}
          >
            {item.name}
          </p>
          <p className={`${roboto700_italic.className} text-xs text-[#FF2E93] truncate mt-0.5`}>
            {subtitle}
          </p>
          {isTrack && item.duration && (
            <p className="font-mono text-[10px] text-[#B8A5C8] mt-1">
              [{item.duration}]
            </p>
          )}
        </div>
      </div>
    );
  }

  const isOdd = rank % 2 === 1;

  return (
    <div
      className={`flex items-center gap-2.5 py-1.5 px-2.5 border ${
        isOdd
          ? "bg-[#1A1324] border-[#C084FC]/50"
          : "bg-[#110C18] border-[#FF2E93]/50"
      } ${className}`}
    >
      <span
        className={`${league_spartan.className} w-6 text-center text-sm leading-none ${
          isOdd ? "text-[#C084FC]" : "text-[#FF2E93]"
        }`}
      >
        {rankLabel}
      </span>

      <div className="w-8 h-8 border border-[#F5EFFA]/40 overflow-hidden shrink-0 bg-[#0C0910]">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-[#C084FC]">
            ✦
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={`${league_spartan.className} text-[13px] uppercase text-[#F5EFFA] truncate leading-tight`}
        >
          {item.name}
        </p>
        <p className={`${roboto400.className} text-[10px] text-[#B8A5C8] truncate`}>
          {subtitle}
        </p>
      </div>

      {isTrack && item.duration ? (
        <span className="font-mono text-[10px] text-[#FF2E93] shrink-0">
          {item.duration}
        </span>
      ) : (
        <span className="text-[10px] text-[#C084FC] shrink-0">♦</span>
      )}
    </div>
  );
}
