import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { roboto700, roboto700_italic } from "@/public/fonts";

interface NewspaperListItemProps {
  item: TemplateItem;
  rank: number;
  className?: string;
}

export default function NewspaperListItem({ item, rank, className = "" }: NewspaperListItemProps) {
  const isTrack = item.type === "track";
  const subtitle = isTrack
    ? item.artists?.join(" ") || "No artist"
    : item.genres && item.genres.length > 0
      ? `Genres: ${item.genres.join(", ")}`
      : "No genre";
  const meta = isTrack
    ? `Duration: ${item.duration}`
    : `Popularity: ${item.popularity}`;

  return (
    <div className={`min-h-[72px] ${className}`}>
      <p className="uppercase">
        <b className={roboto700_italic.className}>{item.name}</b>
      </p>
      <p className="text-xs">{subtitle}</p>
      <p className="text-xs">{meta}</p>
    </div>
  );
}