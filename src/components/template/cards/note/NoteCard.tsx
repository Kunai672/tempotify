import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import NoteListItem from "../../shared/NoteListItem";
import { poppins, poppins600 } from "@/public/fonts";
import {
  Camera,
  ChevronLeft,
  ListChecks,
  Highlighter,
  CircleEllipsis,
  SquarePen,
} from "lucide-react";

interface NoteCardProps extends Omit<BaseTemplateProps, "children"> {}

const NoteCard = forwardRef<HTMLDivElement, NoteCardProps>((props, ref) => {
  const { title, timeRange, items, templateId } = props;

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      className={`text-black ${poppins.className}`}
      style={{ backgroundColor: "#F9F9F9" }}
    >
      {({ title, timeRange, items }: { title: string; timeRange: string; items: any[] }) => (
        <div className="w-full h-full rounded-box p-4 flex flex-col">
          <div className="flex justify-between mt-4">
            <div className="flex w-max">
              <ChevronLeft color="#dfba5e" />
              <p style={{ color: "#dfba5e" }}>Tempotify</p>
            </div>
            <div className="flex w-max">
              <ListChecks color="#dfba5e" className="mx-2" />
              <Camera color="#dfba5e" className="mx-2" />
              <Highlighter color="#dfba5e" className="mx-2" />
              <CircleEllipsis color="#dfba5e" className="mx-2" />
              <SquarePen color="#dfba5e" className="mx-2" />
            </div>
          </div>
          <div className="w-full pt-8 px-4 mt-2">
            <h3 className={`${poppins600.className} text-4xl mb-2`}>
              {title}
            </h3>
            <p className="text-xl">{timeRange}</p>
            <div className="mt-4">
              {items.map((item, index) => (
                <NoteListItem key={item.id || index} item={item} />
              ))}
            </div>
          </div>
          <div className="w-full flex justify-between items-center pt-3 mt-auto" style={{ borderColor: "#dfba5e" }}>
            <div className="w-1/2">
              <SpotifySVG fill="#dfba5e" className="w-auto h-5" />
            </div>
            <div>
              <p className="font-bold" style={{ fontSize: "0.8rem", color: "#dfba5e" }}>
                Tempotify
              </p>
            </div>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

NoteCard.displayName = "NoteCard";

export default NoteCard;