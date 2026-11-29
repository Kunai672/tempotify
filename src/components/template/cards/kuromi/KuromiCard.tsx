import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import KuromiListItem from "../../shared/KuromiListItem";
import dateFormat from "dateformat";

interface KuromiCardProps extends Omit<BaseTemplateProps, "children"> {}

const KuromiCard = forwardRef<HTMLDivElement, KuromiCardProps>((props, ref) => {
  const { title, timeRange, items, templateId, volNo = 1 } = props;

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      volNo={volNo}
      className="text-[#E0D0E0] bg-[#0E0A12] select-none overflow-hidden"
    >
      {({ title, timeRange, volNo, items }: { title: string; timeRange: string; volNo: number; items: any[] }) => (
        <div className="w-full h-full relative overflow-hidden p-8 flex flex-col">
          <div className="pointer-events-none absolute -top-28 -right-28 w-80 h-80 rounded-full bg-[#9B59B6]/25 blur-[70px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-[#FF2E88]/15 blur-[70px]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "linear-gradient(#9B59B6 1px, transparent 1px), linear-gradient(90deg, #9B59B6 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

          <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#8B7A8B] pb-4 border-b border-[#9B59B6]/30">
            <span>{dateFormat(new Date(), "mmm d, yyyy")}</span>
            <span className="text-[#9B59B6]">Vol. {volNo}</span>
          </div>

          <div className="relative z-10 mt-7 mb-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">🖤</span>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#9B59B6]">Midnight Mischief</p>
            </div>
            <h2 className="text-5xl font-black uppercase tracking-tight leading-none text-[#E0D0E0]" style={{ textShadow: "0 0 24px rgba(155,89,182,0.6)" }}>
              {title}
            </h2>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#8B7A8B]">{timeRange}</p>
          </div>

          <div className="relative z-10 flex-1 flex flex-col justify-between py-1 space-y-2">
            {items.slice(0, 10).map((item, index) => (
              <KuromiListItem key={item.id || index} item={item} rank={index + 1} />
            ))}
          </div>

          <div className="relative z-10 pt-4 mt-auto border-t border-[#9B59B6]/30 flex items-center justify-between">
            <SpotifySVG fill="#9B59B6" width={84} height={25} />
            <span className="text-xs uppercase tracking-[0.25em] text-[#8B7A8B]">Tempotify</span>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

KuromiCard.displayName = "KuromiCard";

export default KuromiCard;
