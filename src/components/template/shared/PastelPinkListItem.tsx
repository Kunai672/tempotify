import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { modak, poppins, poppins600 } from "@/public/fonts";

interface PastelPinkListItemProps {
  item: TemplateItem;
  className?: string;
  style?: React.CSSProperties;
}

export default function PastelPinkListItem({ item, className = "", style }: PastelPinkListItemProps) {
  const isTrack = item.type === "track";
  const genres = item.genres || [];
  const artists = item.artists || [];

  return (
    <div className={`card w-full h-full shadow-xl flex flex-col ${className}`} style={style}>
      <div className="relative w-full h-full">
        <figure className="w-full h-full">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={`${item.name}'s image`}
              className="w-full h-full object-cover rounded-2xl opacity-70"
              style={{
                maxWidth: "unset",
                aspectRatio: "8 / 9",
                filter: "grayscale(100%)",
              }}
            />
          ) : (
            <div
              className="bg-white w-full h-full object-cover rounded-2xl opacity-70"
              style={{
                maxWidth: "unset",
                aspectRatio: "8 / 9",
                filter: "grayscale(100%)",
              }}
            ></div>
          )}
        </figure>
      </div>
    </div>
  );
}