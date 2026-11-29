import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import KuromiListItem from "../../shared/KuromiListItem";
import { league_spartan, roboto400, roboto700 } from "@/public/fonts";
import dateFormat from "dateformat";

interface KuromiCardProps extends Omit<BaseTemplateProps, "children"> {}

function KuromiJesterSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} fill="none">
      {/* Jester ears / horns */}
      <path
        d="M32 22C24 10 12 6 6 12C12 18 14 26 22 30Z"
        fill="#171120"
        stroke="#F5EFFA"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 22C40 10 52 6 58 12C52 18 50 26 42 30Z"
        fill="#171120"
        stroke="#F5EFFA"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Jester pom-poms */}
      <circle cx="6" cy="12" r="4" fill="#FF2E93" stroke="#F5EFFA" strokeWidth="2" />
      <circle cx="58" cy="12" r="4" fill="#FF2E93" stroke="#F5EFFA" strokeWidth="2" />
      {/* Pink skull emblem */}
      <circle cx="32" cy="27" r="11" fill="#FF2E93" stroke="#F5EFFA" strokeWidth="2.5" />
      <circle cx="28" cy="26" r="2.2" fill="#0C0910" />
      <circle cx="36" cy="26" r="2.2" fill="#0C0910" />
      <path d="M29 33H35" stroke="#0C0910" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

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
      className={`text-[#F5EFFA] bg-[#0C0910] select-none overflow-hidden ${roboto400.className}`}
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
        <div className="w-full h-full flex flex-col relative overflow-hidden">
          {/* Top Punk Checkerboard Strip */}
          <div
            className="h-3.5 w-full shrink-0 border-b border-[#F5EFFA]/40"
            style={{
              backgroundImage:
                "repeating-conic-gradient(#F5EFFA 0% 25%, #0C0910 0% 50%)",
              backgroundSize: "14px 14px",
            }}
          />

          {/* Main Zine Body */}
          <div className="flex-1 flex flex-col p-6 py-4 relative z-10 min-h-0">
            {/* Top Zine Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <KuromiJesterSVG className="w-10 h-8" />
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-[#FF2E93]">
                    CHEEKY &amp; CHARMING
                  </p>
                  <p className={`${roboto700.className} text-xs uppercase tracking-[0.18em] text-[#C084FC]`}>
                    {dateFormat(new Date(), "mmm d, yyyy")}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1">
                <span className="px-2 py-0.5 bg-[#FF2E93] text-black font-mono text-[10px] font-bold uppercase tracking-wider rotate-1">
                  {timeRange}
                </span>
                <span className="font-mono text-[9px] text-[#B8A5C8] tracking-[0.2em]">
                  ISSUE #{volNo < 10 ? `0${volNo}` : volNo}
                </span>
              </div>
            </div>

            {/* Title Banner */}
            <div className="mb-4 relative">
              <div className="inline-block max-w-full bg-[#F5EFFA] text-[#0C0910] px-3 py-1 -rotate-1 border-2 border-[#FF2E93] shadow-[4px_4px_0_#C084FC]">
                <h2
                  className={`${league_spartan.className} text-[28px] uppercase leading-none tracking-tight truncate`}
                >
                  {title}
                </h2>
              </div>
            </div>

            {/* #1 Featured Tilted Polaroid Cutout */}
            {items.length > 0 && (
              <div className="mb-3.5 mt-1">
                <KuromiListItem item={items[0]} rank={1} featured />
              </div>
            )}

            {/* #2 - #10 Alternating Punk Zine Strips */}
            <div className="flex-1 flex flex-col justify-between space-y-1.5 min-h-0">
              {items.slice(1, 10).map((item, index) => (
                <KuromiListItem
                  key={item.id || index + 1}
                  item={item}
                  rank={index + 2}
                />
              ))}
            </div>

            {/* Footer */}
            <div className="pt-3 mt-3 border-t border-dashed border-[#C084FC]/40 flex items-center justify-between">
              <SpotifySVG fill="#FF2E93" width={78} height={22} />
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#C084FC]">
                TEMPOTIFY ☠ ZINE
              </span>
            </div>
          </div>

          {/* Bottom Punk Checkerboard Strip */}
          <div
            className="h-3.5 w-full shrink-0 border-t border-[#F5EFFA]/40"
            style={{
              backgroundImage:
                "repeating-conic-gradient(#F5EFFA 0% 25%, #0C0910 0% 50%)",
              backgroundSize: "14px 14px",
            }}
          />
        </div>
      )}
    </BaseTemplate>
  );
});

KuromiCard.displayName = "KuromiCard";

export default KuromiCard;
