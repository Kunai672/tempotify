import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import GtaListItem from "../../shared/GtaListItem";
import dateFormat from "dateformat";

interface Gta5CardProps extends Omit<BaseTemplateProps, "children"> {}

const Gta5Card = forwardRef<HTMLDivElement, Gta5CardProps>((props, ref) => {
  const { title, timeRange, items, templateId, volNo = 1 } = props;

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      volNo={volNo}
      className="text-[#E8E8E8] bg-[#0A0F0A] select-none overflow-hidden"
    >
      {({ title, timeRange, volNo, items }: { title: string; timeRange: string; volNo: number; items: any[] }) => (
        <div className="w-full h-full relative overflow-hidden p-8 flex flex-col">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#12240F] via-[#0A120A] to-[#050805]" />
          <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#8CC63F]/20 blur-[90px]" />
          <div className="pointer-events-none absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#8CC63F]/10 to-transparent" />

          <div className="relative z-10 flex items-center justify-between pb-3">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#A8C65F] font-bold">
              <span className="block w-1.5 h-1.5 rounded-full bg-[#8CC63F]" />
              GTA V
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#A8C65F]">
              Vol. {volNo}
            </span>
          </div>

          <div className="relative z-10 mt-5 mb-5">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#8CC63F] mb-2">Los Santos</p>
            <h2
              className="text-5xl font-black leading-none uppercase tracking-tight text-[#EFF5E4]"
              style={{ textShadow: "0 0 30px rgba(140,198,63,0.55)" }}
            >
              {title}
            </h2>
            <p className="mt-3 text-[10px] text-[#A8C65F] uppercase tracking-[0.3em]">
              {dateFormat(new Date(), "mmm d, yyyy")} — {timeRange}
            </p>
          </div>

          <div className="relative z-10 flex-1 flex flex-col justify-between py-1 space-y-2">
            {items.slice(0, 10).map((item, index) => (
              <GtaListItem key={item.id || index} item={item} rank={index + 1} accent="#8CC63F" />
            ))}
          </div>

          <div className="relative z-10 pt-4 mt-auto border-t border-[#8CC63F]/30 flex items-center justify-between">
            <SpotifySVG fill="#8CC63F" width={84} height={25} />
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/70">Tempotify</span>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

Gta5Card.displayName = "Gta5Card";

export default Gta5Card;
