import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import HelloKittyListItem from "../../shared/HelloKittyListItem";
import dateFormat from "dateformat";

interface HelloKittyCardProps extends Omit<BaseTemplateProps, "children"> {}

const HelloKittyCard = forwardRef<HTMLDivElement, HelloKittyCardProps>((props, ref) => {
  const { title, timeRange, items, templateId, volNo = 1 } = props;

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      volNo={volNo}
      className="text-[#4A1F2A] bg-[#FFE5EF] select-none"
    >
      {({ title, timeRange, volNo, items }: { title: string; timeRange: string; volNo: number; items: any[] }) => (
        <div className="w-full h-full relative overflow-hidden p-8 flex flex-col">
          <div className="pointer-events-none absolute inset-0 opacity-[0.18]" style={{ backgroundImage: "radial-gradient(#FF2E88 1.5px, transparent 1.5px)", backgroundSize: "26px 26px" }} />
          <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/60 blur-[10px]" />

          <div className="relative z-10 flex items-center justify-between pb-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border-2 border-[#4A1F2A]">
                <span className="text-lg leading-none">🎀</span>
              </span>
              <span className="font-bold text-sm uppercase tracking-[0.2em] text-[#FF2E88]">Tempotify</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C46A88]">Vol. {volNo}</span>
          </div>

          <div className="relative z-10 mt-4 mb-5 text-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C46A88] mb-2">{dateFormat(new Date(), "mmmm d, yyyy")}</p>
            <h2 className="text-5xl font-black text-[#FF2E88] leading-none tracking-tight" style={{ textShadow: "3px 3px 0 #fff" }}>
              {title}
            </h2>
            <div className="inline-block mt-3 px-4 py-1 rounded-full bg-white border-2 border-[#FFB3C6]">
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#C46A88]">{timeRange}</p>
            </div>
          </div>

          <div className="relative z-10 flex-1 flex flex-col justify-between py-1 space-y-2">
            {items.slice(0, 10).map((item, index) => (
              <HelloKittyListItem key={item.id || index} item={item} rank={index + 1} />
            ))}
          </div>

          <div className="relative z-10 pt-3 mt-auto flex items-center justify-between">
            <SpotifySVG fill="#FF2E88" width={84} height={25} />
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white border-2 border-[#FF2E88]">
              <span className="text-sm leading-none">🎀</span>
            </span>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

HelloKittyCard.displayName = "HelloKittyCard";

export default HelloKittyCard;
