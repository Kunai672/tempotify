import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import HelloKittyListItem from "../../shared/HelloKittyListItem";
import { modak, poppins, poppins600 } from "@/public/fonts";
import dateFormat from "dateformat";

interface HelloKittyCardProps extends Omit<BaseTemplateProps, "children"> {}

function KittyBowSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 50" className={className} fill="none">
      {/* Left bow loop */}
      <path
        d="M36 25C26 10 8 8 6 22C4 35 18 42 36 28Z"
        fill="#E6002D"
        stroke="#2B1B1E"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Right bow loop */}
      <path
        d="M44 25C54 10 72 8 74 22C76 35 62 42 44 28Z"
        fill="#E6002D"
        stroke="#2B1B1E"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Inner creases */}
      <path
        d="M20 23C24 23 28 24 31 26M60 23C56 23 52 24 49 26"
        stroke="#2B1B1E"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Center knot */}
      <circle
        cx="40"
        cy="26"
        r="8.5"
        fill="#E6002D"
        stroke="#2B1B1E"
        strokeWidth="3.5"
      />
    </svg>
  );
}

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
      className={`text-[#2B1B1E] bg-[#FFF5F7] select-none overflow-hidden ${poppins.className}`}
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
        <div
          className="w-full h-full p-4 flex flex-col relative"
          style={{
            backgroundColor: "#FFFFFF",
            backgroundImage:
              "linear-gradient(90deg, rgba(230, 0, 45, 0.22) 50%, transparent 50%), linear-gradient(rgba(230, 0, 45, 0.22) 50%, transparent 50%)",
            backgroundSize: "28px 28px",
          }}
        >
          {/* Inner White Kawaii Sticker Sheet */}
          <div className="w-full h-full bg-white rounded-[26px] border-[3px] border-[#2B1B1E] shadow-[6px_6px_0_#2B1B1E] p-4 flex flex-col overflow-hidden">
            {/* Top Sanrio Stationery Bar */}
            <div className="flex items-center justify-between pb-2.5 border-b-2 border-dashed border-[#FF9EBB]">
              <div className="flex items-center gap-2">
                <KittyBowSVG className="w-10 h-6" />
                <span
                  className={`${poppins600.className} text-[11px] uppercase tracking-[0.18em] text-[#E6002D]`}
                >
                  Hello Kitty
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className={`${poppins600.className} text-[10px] px-2 py-0.5 rounded-full bg-[#0057B8] text-white border-[1.5px] border-[#2B1B1E]`}
                >
                  {timeRange}
                </span>
                <span
                  className={`${poppins600.className} text-[10px] px-2 py-0.5 rounded-full bg-[#FFD400] text-[#2B1B1E] border-[1.5px] border-[#2B1B1E]`}
                >
                  VOL.{volNo}
                </span>
              </div>
            </div>

            {/* Title Banner */}
            <div className="my-2.5 text-center relative">
              <div className="flex items-center justify-center gap-2.5 px-2">
                <span className="text-[#FFD400] text-lg leading-none shrink-0">★</span>
                <h2
                  className={`${modak.className} text-[32px] text-[#E6002D] leading-tight tracking-wide truncate max-w-[360px]`}
                  style={{
                    WebkitTextStroke: "1.5px #2B1B1E",
                    textShadow: "3px 3px 0 #FFD400",
                  }}
                >
                  {title}
                </h2>
                <span className="text-[#0057B8] text-lg leading-none shrink-0">♥</span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A545E] mt-1">
                {dateFormat(new Date(), "mmmm d, yyyy")}
              </p>
            </div>

            {/* #1 Hero Sticker */}
            {items.length > 0 && (
              <div className="mb-3">
                <HelloKittyListItem item={items[0]} rank={1} featured />
              </div>
            )}

            {/* #2 - #10 Sticker Grid (3x3) */}
            <div className="grid grid-cols-3 gap-2.5 flex-1 content-start">
              {items.slice(1, 10).map((item, index) => (
                <HelloKittyListItem
                  key={item.id || index + 1}
                  item={item}
                  rank={index + 2}
                />
              ))}
            </div>

            {/* Footer */}
            <div className="pt-2.5 mt-auto border-t-2 border-dashed border-[#FF9EBB] flex items-center justify-between">
              <SpotifySVG fill="#E6002D" width={76} height={22} />
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E6002D] border border-[#2B1B1E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFD400] border border-[#2B1B1E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#0057B8] border border-[#2B1B1E]" />
                <span
                  className={`${poppins600.className} text-[10px] uppercase tracking-[0.2em] text-[#2B1B1E] ml-1`}
                >
                  Tempotify
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

HelloKittyCard.displayName = "HelloKittyCard";

export default HelloKittyCard;
