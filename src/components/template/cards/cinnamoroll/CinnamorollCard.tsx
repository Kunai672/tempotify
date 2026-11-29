import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import CinnamorollListItem from "../../shared/CinnamorollListItem";
import { poppins, poppins600 } from "@/public/fonts";
import dateFormat from "dateformat";

interface CinnamorollCardProps extends Omit<BaseTemplateProps, "children"> {}

function CinnamonSwirlSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none">
      <circle cx="20" cy="20" r="18" fill="#FFFFFF" stroke="#5BA3C7" strokeWidth="2.5" />
      <path
        d="M20 20C20 17 23 16 25 18C27 20 26 25 22 26C17 27 13 22 14 17C15 11 22 8 28 11"
        stroke="#5BA3C7"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const CinnamorollCard = forwardRef<HTMLDivElement, CinnamorollCardProps>((props, ref) => {
  const { title, timeRange, items, templateId, volNo = 1 } = props;

  // Arrange top 3 in podium order: #2 (left), #1 (center), #3 (right)
  const podiumOrder = [
    items[1] ? { item: items[1], rank: 2 } : null,
    items[0] ? { item: items[0], rank: 1 } : null,
    items[2] ? { item: items[2], rank: 3 } : null,
  ].filter(Boolean) as { item: any; rank: number }[];

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      volNo={volNo}
      className={`text-[#2B465E] bg-[#D6EEFB] select-none overflow-hidden ${poppins.className}`}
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
        <div className="w-full h-full relative flex flex-col overflow-hidden bg-gradient-to-b from-[#BCE4FA] via-[#E3F4FD] to-[#FFFFFF]">
          {/* Decorative soft stars */}
          <span className="pointer-events-none absolute top-24 left-7 text-[#FFF2B2] text-xl drop-shadow-sm">
            ✦
          </span>
          <span className="pointer-events-none absolute top-32 right-8 text-[#FFB7CE] text-lg">
            ✦
          </span>

          {/* Top Fluffy Cloud Scallops */}
          <svg
            viewBox="0 0 540 52"
            className="w-full h-12 shrink-0"
            preserveAspectRatio="none"
          >
            <path
              d="M0 0H540V26C520 42 488 42 468 26C448 44 412 44 392 26C372 44 336 44 316 26C296 44 260 44 240 26C220 44 184 44 164 26C144 44 108 44 88 26C68 42 32 42 0 26Z"
              fill="#FFFFFF"
            />
          </svg>

          {/* Main Content */}
          <div className="relative z-10 flex-1 flex flex-col px-6 pb-4 pt-1 min-h-0">
            {/* Top Café Bar */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CinnamonSwirlSVG className="w-7 h-7" />
                <span
                  className={`${poppins600.className} text-[11px] uppercase tracking-[0.2em] text-[#4A90C2]`}
                >
                  Café Cinnamon
                </span>
              </div>
              <span
                className={`${poppins600.className} text-[10px] px-2.5 py-0.5 rounded-full bg-white/90 border border-[#9CD2EE] text-[#4A90C2]`}
              >
                {timeRange} • Vol.{volNo}
              </span>
            </div>

            {/* Title */}
            <div className="text-center mb-5">
              <h2
                className={`${poppins600.className} text-[34px] text-[#4A90C2] leading-tight tracking-tight truncate px-2`}
                style={{ textShadow: "2px 2px 0 #FFFFFF" }}
              >
                {title}
              </h2>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#6B8EA8] mt-0.5">
                {dateFormat(new Date(), "mmmm d, yyyy")}
              </p>
            </div>

            {/* Top 3 Cloud Podium */}
            {podiumOrder.length > 0 && (
              <div className="grid grid-cols-3 gap-2.5 items-start mb-4">
                {podiumOrder.map(({ item, rank }) => (
                  <CinnamorollListItem
                    key={item.id || rank}
                    item={item}
                    rank={rank}
                    podium
                  />
                ))}
              </div>
            )}

            {/* #4 - #10 Stitched Cloud Capsules */}
            <div className="flex-1 flex flex-col justify-between space-y-2 min-h-0">
              {items.slice(3, 10).map((item, index) => (
                <CinnamorollListItem
                  key={item.id || index + 3}
                  item={item}
                  rank={index + 4}
                />
              ))}
            </div>

            {/* Footer */}
            <div className="pt-3 mt-3 border-t border-dashed border-[#9CD2EE] flex items-center justify-between">
              <SpotifySVG fill="#4A90C2" width={78} height={22} />
              <span
                className={`${poppins600.className} text-[10px] uppercase tracking-[0.24em] text-[#6B8EA8]`}
              >
                Tempotify ☁ Cloud 9
              </span>
            </div>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

CinnamorollCard.displayName = "CinnamorollCard";

export default CinnamorollCard;
