import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import GtaListItem from "../../shared/GtaListItem";
import dateFormat from "dateformat";

interface Gta6CardProps extends Omit<BaseTemplateProps, "children"> {}

const Gta6Card = forwardRef<HTMLDivElement, Gta6CardProps>((props, ref) => {
  const { title, timeRange, items, templateId, volNo = 1 } = props;

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      volNo={volNo}
      className="text-white bg-[#0B0413] select-none overflow-hidden"
    >
      {({ title, timeRange, volNo, items }: { title: string; timeRange: string; volNo: number; items: any[] }) => (
        <div className="w-full h-full relative overflow-hidden p-8 flex flex-col">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2A0A3A] via-[#12061F] to-[#0B0413]" />
          <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#FF2E97]/30 blur-[80px]" />
          <div className="pointer-events-none absolute top-1/3 -left-24 w-72 h-72 rounded-full bg-[#00E5FF]/20 blur-[80px]" />
          <div className="pointer-events-none absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#FF2E97]/20 to-transparent" />

          <div className="relative z-10 flex items-center justify-between pb-3">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#FF6BB5] font-bold">
              <span className="block w-1.5 h-1.5 rounded-full bg-[#00E5FF]" />
              GTA VI
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#FF6BB5]">
              Vol. {volNo}
            </span>
          </div>

          <div className="relative z-10 mt-5 mb-5">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#00E5FF] mb-2">Vice City Nights</p>
            <h2
              className="text-5xl font-black leading-none uppercase tracking-tight text-white"
              style={{ textShadow: "0 0 30px rgba(255,46,151,0.8)" }}
            >
              {title}
            </h2>
            <p className="mt-3 text-[10px] text-[#FF6BB5] uppercase tracking-[0.3em]">
              {dateFormat(new Date(), "mmm d, yyyy")} — {timeRange}
            </p>
          </div>

          <div className="relative z-10 flex-1 flex flex-col justify-between py-1 space-y-2">
            {items.slice(0, 10).map((item, index) => (
              <GtaListItem key={item.id || index} item={item} rank={index + 1} accent="#FF2E97" />
            ))}
          </div>

          <div className="relative z-10 pt-4 mt-auto border-t border-[#FF2E97]/30 flex items-center justify-between">
            <SpotifySVG fill="#FF2E97" width={84} height={25} />
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/70">Tempotify</span>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

Gta6Card.displayName = "Gta6Card";

export default Gta6Card;
