import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import MatchaListItem from "../../shared/MatchaListItem";
import { alice, fira_sans400, fira_sans600 } from "@/public/fonts";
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
      className={`text-[#1F2A1D] bg-[#F3EFE4] select-none overflow-hidden ${fira_sans400.className}`}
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
        <div className="w-full h-full relative flex overflow-hidden">
          {/* Subtle washi paper vertical grain */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #2D4729 0px, #2D4729 1px, transparent 1px, transparent 8px)",
            }}
          />

          {/* Left / Main Ceremonial Content */}
          <div className="relative z-10 flex-1 flex flex-col p-6 pr-5 min-w-0">
            {/* Top date + tea leaf motif */}
            <div className="flex items-center justify-between pb-3 border-b border-[#4A6B41]/30">
              <div className="flex items-center gap-2">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-[#4A6B41]"
                >
                  <path
                    d="M19 4C12 4 6 9 6 17C14 17 19 11 19 4Z"
                    fill="#4A6B41"
                    fillOpacity="0.2"
                    stroke="#4A6B41"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M6 17C9 14 13 10 17 6"
                    stroke="#4A6B41"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#5C6E58]">
                  {dateFormat(new Date(), "mmm d, yyyy")}
                </span>
              </div>
              <span
                className={`${fira_sans600.className} text-[10px] uppercase tracking-[0.2em] px-2 py-0.5 border border-[#4A6B41]/40 text-[#2D4729] bg-[#E8E2D0]`}
              >
                {timeRange}
              </span>
            </div>

            {/* Title Block */}
            <div className="mt-4 mb-4">
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#C84B31] mb-1">
                First Harvest • 一番茶
              </p>
              <h2
                className={`${alice.className} text-[34px] leading-tight text-[#1F2A1D] tracking-tight truncate`}
              >
                {title}
              </h2>
            </div>

            {/* Top 2 Ceremonial Featured Cards */}
            <div className="grid grid-cols-2 gap-3 mb-3.5">
              {items.slice(0, 2).map((item, index) => (
                <MatchaListItem
                  key={item.id || index}
                  item={item}
                  rank={index + 1}
                  featured
                />
              ))}
            </div>

            {/* Section Divider */}
            <div className="flex items-center gap-2 mb-2.5">
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#4A6B41] shrink-0">
                Tasting Notes
              </span>
              <div className="h-px flex-1 bg-[#4A6B41]/25" />
            </div>

            {/* #3 - #10 in 2-column menu */}
            <div className="grid grid-cols-2 gap-x-3 gap-y-2 flex-1 content-start">
              {items.slice(2, 10).map((item, index) => (
                <MatchaListItem
                  key={item.id || index + 2}
                  item={item}
                  rank={index + 3}
                />
              ))}
            </div>

            {/* Footer */}
            <div className="pt-3 mt-auto border-t border-[#4A6B41]/30 flex items-center justify-between">
              <SpotifySVG fill="#2D4729" width={78} height={22} />
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#5C6E58]">
                Tempotify • Uji Blend
              </span>
            </div>
          </div>

          {/* Right Vertical Ceremonial Sidebar */}
          <div className="relative z-10 w-12 bg-[#2D4729] text-[#F3EFE4] flex flex-col items-center justify-between py-6 shrink-0 border-l-2 border-[#C4A46C]/60">
            <span className="text-[10px] tracking-[0.25em] text-[#C4A46C] font-mono">
              {volNo < 10 ? `0${volNo}` : volNo}
            </span>

            <div
              className={`${alice.className} text-xs tracking-[0.35em] uppercase text-[#E6E0CE]`}
              style={{ writingMode: "vertical-rl" }}
            >
              Matcha • Tea Room Sessions
            </div>

            {/* Red Hanko Seal Stamp */}
            <div className="w-8 h-8 border-2 border-[#C84B31] bg-[#C84B31] text-[#F3EFE4] flex items-center justify-center shadow-sm">
              <span className={`${alice.className} text-base font-bold leading-none`}>
                茶
              </span>
            </div>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

MatchaCard.displayName = "MatchaCard";

export default MatchaCard;
