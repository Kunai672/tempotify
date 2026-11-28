import React from "react";
import { TemplateItem } from "../types/TemplateItem";
import { indie_flower, roboto400 } from "@/public/fonts";

interface PhotographyListItemProps {
  item: TemplateItem;
  className?: string;
}

export default function PhotographyListItem({ item, className = "" }: PhotographyListItemProps) {
  return (
    <div
      className={`card rounded-none bg-white border border-gray-300 text-black w-full h-full shadow-xl overflow-hidden p-2 flex flex-col ${className}`}
    >
      <div className="relative w-full overflow-hidden h-4/5">
        <figure className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={`${item.name}'s image`}
              className="w-40 object-cover aspect-square"
              style={{ maxWidth: "unset" }}
            />
          ) : (
            <div className="bg-black w-40 h-40"></div>
          )}
        </figure>
      </div>
      <div className="grow flex flex-col justify-center">
        <h4 className="text-center text-xl ">
          <b className={indie_flower.className}>{item.name}</b>
        </h4>
        {item.type === "track" && item.artists && (
          <p className="text-center text-xs ">
            <span className={roboto400.className}>
              {item.artists.join(", ") || "No artists"}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}