import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import MatchaListItem from "../../shared/MatchaListItem";
import dateFormat from "dateformat";

interface MatchaCardProps extends Omit<BaseTemplateProps, "children"> {}

const MatchaCard = forwardRef<HTMLDivElement, MatchaCardProps>((props, ref) => {
  const { title, timeRange, items, templateId, volNo = 1 } = props;

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      volNo={volNo}
      className="text-[#2C3A2C] bg-[#F4F1E8] select-none"
      style={{ fontFamily: "Georgia, serif" }}
    >
      {({ title, timeRange, volNo, items }: { title: string; timeRange: string; volNo: number; items: any[] }) => (
        <div className="w-full h-full relative overflow-hidden p-8 flex flex-col">
          <div className="pointer-events-none absolute -top-32 -right-32 w-80 h-80 rounded-full bg-[#6B8F71]/10 blur-[40px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#A8C69F]/20 blur-[50px]" />

          <div className="relative z-10 flex items-center justify-between text-xs text-[#7A8B6E] pb-4 border-b border-[#6B8F71]/20">
            <span className="uppercase tracking-[0.2em]">{dateFormat(new Date(), "mmmm d, yyyy")}</span>
            <span className="uppercase tracking-[0.2em]">Vol. {volNo}</span>
          </div>

          <div className="relative z-10 mt-8 mb-6">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#6B8F71] mb-2">Tea Room Sessions</p>
            <h2 className="text-5xl font-normal text-[#2C3A2C] leading-none" style={{ fontFamily: "Georgia, serif" }}>
              {title}
            </h2>
            <div className="flex items-center gap-3 mt-3">
              <span className="h-px w-12 bg-[#6B8F71]/50" />
              <p className="text-xs uppercase tracking-[0.2em] text-[#5A6B52]">{timeRange}</p>
            </div>
          </div>

          <div className="relative z-10 flex-1 flex flex-col justify-between py-1 space-y-2">
            {items.slice(0, 10).map((item, index) => (
              <MatchaListItem key={item.id || index} item={item} rank={index + 1} />
            ))}
          </div>

          <div className="relative z-10 pt-4 mt-auto border-t border-[#6B8F71]/20 flex items-center justify-between">
            <SpotifySVG fill="#6B8F71" width={84} height={25} />
            <span className="text-xs uppercase tracking-[0.25em] text-[#7A8B6E]">Tempotify</span>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

MatchaCard.displayName = "MatchaCard";

export default MatchaCard;
