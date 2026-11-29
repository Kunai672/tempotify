import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import CinnamorollListItem from "../../shared/CinnamorollListItem";
import dateFormat from "dateformat";

interface CinnamorollCardProps extends Omit<BaseTemplateProps, "children"> {}

const CinnamorollCard = forwardRef<HTMLDivElement, CinnamorollCardProps>((props, ref) => {
  const { title, timeRange, items, templateId, volNo = 1 } = props;

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      volNo={volNo}
      className="text-[#3A4A5A] bg-[#E8F4FA] select-none"
    >
      {({ title, timeRange, volNo, items }: { title: string; timeRange: string; volNo: number; items: any[] }) => (
        <div className="w-full h-full relative overflow-hidden p-8 flex flex-col">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#D6ECF7] via-[#EAF6FC] to-[#FFFFFF]" />
          <div className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full bg-white/70 blur-[30px]" />
          <div className="pointer-events-none absolute top-24 -left-16 w-56 h-56 rounded-full bg-white/50 blur-[20px]" />

          <div className="relative z-10 flex items-center justify-between pb-4 border-b border-[#87CEEB]/40">
            <div className="flex items-center gap-2">
              <span className="text-xl">☁️</span>
              <span className="font-bold text-sm uppercase tracking-[0.2em] text-[#5BA3C7]">Tempotify</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7AAFC4]">Vol. {volNo}</span>
          </div>

          <div className="relative z-10 mt-6 mb-5 text-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#7AAFC4] mb-2">{dateFormat(new Date(), "mmmm d, yyyy")}</p>
            <h2 className="text-5xl font-black text-[#5BA3C7] leading-none tracking-tight" style={{ textShadow: "2px 2px 0 #fff" }}>
              {title}
            </h2>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#6B8A9E]">{timeRange}</p>
          </div>

          <div className="relative z-10 flex-1 flex flex-col justify-between py-1 space-y-2">
            {items.slice(0, 10).map((item, index) => (
              <CinnamorollListItem key={item.id || index} item={item} rank={index + 1} />
            ))}
          </div>

          <div className="relative z-10 pt-4 mt-auto flex items-center justify-between">
            <SpotifySVG fill="#5BA3C7" width={84} height={25} />
            <span className="text-xl">☁️</span>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

CinnamorollCard.displayName = "CinnamorollCard";

export default CinnamorollCard;
