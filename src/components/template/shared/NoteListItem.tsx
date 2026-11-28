import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { poppins, poppins600 } from "@/public/fonts";
import { CircleCheck } from "lucide-react";

interface NoteListItemProps {
  item: TemplateItem;
  className?: string;
}

export default function NoteListItem({ item, className = "" }: NoteListItemProps) {
  const isTrack = item.type === "track";
  const genres = item.genres || [];
  const artists = item.artists || [];

  return (
    <div className={`min-h-[72px] flex items-start ${className}`}>
      <div style={{ marginTop: "0.1rem" }} className="mr-1">
        <CircleCheck color="#fff" fill="#dfba5e" />
      </div>
      <div>
        <p className={`${poppins600.className} uppercase`}>
          <b>{item.name}</b>
        </p>
        {isTrack ? (
          <p className="text-xs">
            Artists: {Array.from(artists).join(" ") || "No artist"}
          </p>
        ) : (
          <p className="text-xs">Genres: {genres.join(", ") || "No genre"}</p>
        )}
        {isTrack ? (
          <p className="text-xs">Duration: {item.duration}</p>
        ) : (
          <p className="text-xs">Popularity: {item.popularity}</p>
        )}
      </div>
    </div>
  );
}