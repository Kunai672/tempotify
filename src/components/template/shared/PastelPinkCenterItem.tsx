import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { modak, poppins, poppins600 } from "@/public/fonts";

interface PastelPinkCenterItemProps {
  item: TemplateItem;
  className?: string;
}

export default function PastelPinkCenterItem({ item, className = "" }: PastelPinkCenterItemProps) {
  const isTrack = item.type === "track";
  const genres = item.genres || [];
  const artists = item.artists || [];

  return (
    <div key={item.id} className={`mb-5 ${className}`}>
      <div className="relative w-full">
        <h4 className="text-center text-xl w-full text-[#FE2A92]">
          <b className={modak.className}>{item.name}</b>
        </h4>
        <h4
          className="text-center text-xl w-full text-transparent"
          style={{
            WebkitTextStroke: "white",
            WebkitTextStrokeWidth: "1px",
            position: "absolute",
            top: "-2px",
            left: "calc(50% - 3px)",
            transform: "translateX(-50%)",
          }}
        >
          <b className={modak.className}>{item.name}</b>
        </h4>
      </div>
      <p className="text-center text-xs text-white">
        <span className={poppins.className}>
          {isTrack
            ? artists.join(", ") || "No artists"
            : genres.join(", ") || "No genre"}
        </span>
      </p>
    </div>
  );
}