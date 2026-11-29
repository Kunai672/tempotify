import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import Gta5ListItem from "../../shared/Gta5ListItem";
import { league_spartan, roboto400 } from "@/public/fonts";
import dateFormat from "dateformat";

interface Gta5CardProps extends Omit<BaseTemplateProps, "children"> {}

function WantedStarsSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 20" className={className} fill="none">
      {[0, 22, 44, 66, 88].map((x) => (
        <path
          key={x}
          d={`M${x + 10} 1L${x + 12.6} 6.6L${x + 18.8} 7.4L${x + 14.2} 11.7L${x + 15.4} 17.8L${x + 10} 14.8L${x + 4.6} 17.8L${x + 5.8} 11.7L${x + 1.2} 7.4L${x + 7.4} 6.6Z`}
          fill="#F2B705"
          stroke="#0D120E"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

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
      className={`text-[#F4F4F0] bg-[#0D120E] select-none overflow-hidden ${roboto400.className}`}
    >
      {({
        title,
        timeRange,
        volNo,
        items,
      }: {
        title: string;
        timeRange: string;
        volNo: number;
        items: any[];
      }) => (
        <div className="w-full h-full relative overflow-hidden p-6 flex flex-col bg-[#0D120E]">
          {/* Tactical Blueprint Grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.1]"
            style={{
              backgroundImage:
                "linear-gradient(#56A832 1px, transparent 1px), linear-gradient(90deg, #56A832 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          {/* Top HUD Bar with 5-Star Wanted Level */}
          <div className="relative z-10 flex items-center justify-between pb-3 border-b-2 border-[#56A832]/50">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-[#56A832] text-[#0D120E] font-mono text-[11px] font-bold uppercase tracking-wider">
                LS // HEIST
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9EB59E]">
                CASE #{volNo < 10 ? `0${volNo}` : volNo}
              </span>
            </div>
            <WantedStarsSVG className="w-28 h-5" />
          </div>

          {/* Title Dossier Header */}
          <div className="relative z-10 mt-3.5 mb-3.5 flex items-end justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#7ED957] mb-1">
                LOS SANTOS • {dateFormat(new Date(), "mmm d, yyyy")}
              </p>
              <h2
                className={`${league_spartan.className} text-[34px] uppercase leading-tight tracking-tight text-[#F4F4F0] truncate`}
                style={{ textShadow: "2px 2px 0 #56A832" }}
              >
                {title}
              </h2>
            </div>
            <span className="shrink-0 font-mono text-[10px] uppercase px-2 py-1 border border-[#F2B705]/70 text-[#F2B705] bg-[#141D15]">
              {timeRange}
            </span>
          </div>

          {/* Top 2 High-Value Targets */}
          <div className="relative z-10 grid grid-cols-2 gap-3 mb-3">
            {items.slice(0, 2).map((item, index) => (
              <Gta5ListItem
                key={item.id || index}
                item={item}
                rank={index + 1}
                target
              />
            ))}
          </div>

          {/* Dossier Divider */}
          <div className="relative z-10 flex items-center gap-2 mb-2.5">
            <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#F2B705] shrink-0">
              CREW &amp; ASSETS
            </span>
            <div className="h-px flex-1 bg-[#56A832]/40" />
          </div>

          {/* #3 - #10 in 2-Column Tactical Grid */}
          <div className="relative z-10 grid grid-cols-2 gap-2.5 flex-1 content-start">
            {items.slice(2, 10).map((item, index) => (
              <Gta5ListItem
                key={item.id || index + 2}
                item={item}
                rank={index + 3}
              />
            ))}
          </div>

          {/* Footer HUD */}
          <div className="relative z-10 pt-3 mt-auto border-t-2 border-[#56A832]/50 flex items-center justify-between">
            <SpotifySVG fill="#7ED957" width={78} height={22} />
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F2B705] font-bold">
                RESPECT +
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9EB59E]">
                • TEMPOTIFY
              </span>
            </div>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

Gta5Card.displayName = "Gta5Card";

export default Gta5Card;
