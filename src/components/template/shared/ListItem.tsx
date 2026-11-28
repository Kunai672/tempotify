import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import RankBadge from "./RankBadge";
import ImageThumbnail from "./ImageThumbnail";
import MetadataRow from "./MetadataRow";

interface ListItemProps {
  item: TemplateItem;
  rank: number;
  className?: string;
}

export default function ListItem({ item, rank, className = "" }: ListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(", ") || ""
    : item.genres && item.genres.length > 0
      ? item.genres.join(" • ")
      : "Artist";
  const rightMeta = isTrack ? item.duration : "";

  return (
    <div className={`flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] ${className}`}>
      <div className="flex items-center gap-3 overflow-hidden">
        <RankBadge rank={rank} />
        {item.imageUrl && <ImageThumbnail src={item.imageUrl} alt={item.name} />}
        <div className="truncate">
          <p className="font-semibold text-xs text-white truncate max-w-[270px]">
            {item.name}
          </p>
          {subtitle && (
            <MetadataRow label="" value={subtitle} />
          )}
        </div>
      </div>
      {rightMeta && (
        <span className="shrink-0 pl-2 font-mono text-[11px] text-white/50">
          {rightMeta}
        </span>
      )}
    </div>
  );
}