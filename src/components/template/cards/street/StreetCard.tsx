import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import StreetListItem from "../../shared/StreetListItem";
import dateFormat from "dateformat";

interface StreetCardProps extends Omit<BaseTemplateProps, "children"> {}

const StreetCard = forwardRef<HTMLDivElement, StreetCardProps>((props, ref) => {
  const { title, timeRange, items, templateId, volNo = 1 } = props;

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      volNo={volNo}
      className="text-[#EDEDED] bg-[#0A0A0A] select-none overflow-hidden"
    >
      {({ title, timeRange, volNo, items }: { title: string; timeRange: string; volNo: number; items: any[] }) => (
        <div className="w-full h-full relative overflow-hidden p-8 flex flex-col">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#111111] via-[#0A0A0A] to-[#000000]" />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #8CC63F 0px, #8CC63F 2px, transparent 2px, transparent 22px)",
            }}
          />
          <div className="pointer-events-none absolute -top-32 -right-24 w-80 h-80 rounded-full bg-[#8CC63F]/15 blur-[90px]" />

          <div className="relative z-10 flex items-center justify-between pb-3">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#8CC63F] font-black">
              <span className="block w-2 h-2 bg-[#8CC63F]" />
              Street
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">
              Vol. {volNo}
            </span>
          </div>

          <div className="relative z-10 mt-5 mb-5">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8CC63F] mb-2">
              {dateFormat(new Date(), "mmm d, yyyy")}
            </p>
            <h2 className="text-6xl font-black leading-none uppercase tracking-tighter text-white">
              {title}
            </h2>
            <div className="mt-3 inline-block bg-[#8CC63F] px-2 py-0.5">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-black">{timeRange}</p>
            </div>
          </div>

          <div className="relative z-10 flex-1 flex flex-col justify-between py-1 space-y-2">
            {items.slice(0, 10).map((item, index) => (
              <StreetListItem key={item.id || index} item={item} rank={index + 1} />
            ))}
          </div>

          <div className="relative z-10 pt-4 mt-auto border-t border-white/10 flex items-center justify-between">
            <SpotifySVG fill="#8CC63F" width={84} height={25} />
            <span className="text-[10px] uppercase tracking-[0.35em] text-white/60">Tempotify</span>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

StreetCard.displayName = "StreetCard";

export default StreetCard;
