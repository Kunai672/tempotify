import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import StreetListItem from "../../shared/StreetListItem";
import { league_spartan, roboto400 } from "@/public/fonts";
import dateFormat from "dateformat";

interface StreetCardProps extends Omit<BaseTemplateProps, "children"> {}

function BarcodeSVG({ className = "" }: { className?: string }) {
  const bars = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 3, 2, 1, 4, 1, 2];
  let x = 0;
  return (
    <svg viewBox="0 0 84 24" className={className} fill="#101010">
      {bars.map((w, i) => {
        const rect = (
          <rect key={i} x={x} y={0} width={w * 1.6} height={24} />
        );
        x += w * 1.6 + (i % 2 === 0 ? 2 : 1.5);
        return rect;
      })}
    </svg>
  );
}

const StreetCard = forwardRef<HTMLDivElement, StreetCardProps>((props, ref) => {
  const { title, timeRange, items, templateId, volNo = 1 } = props;

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      volNo={volNo}
      className={`text-[#101010] bg-[#ECECE7] select-none overflow-hidden ${roboto400.className}`}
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
        <div className="w-full h-full relative overflow-hidden p-5 flex flex-col bg-[#ECECE7]">
          {/* Top Industrial Spec Header */}
          <div className="flex items-center justify-between pb-2.5 border-b-2 border-[#101010]">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-[#101010] text-[#E8FF00] font-mono text-[10px] font-bold uppercase tracking-widest">
                &quot;STREET&quot;
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E6E68]">
                DROP #{volNo < 10 ? `0${volNo}` : volNo}
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#101010]">
              {dateFormat(new Date(), "yyyy.mm.dd")}
            </span>
          </div>

          {/* Oversized Brutalist Title */}
          <div className="mt-3 mb-2.5 flex items-end justify-between gap-2">
            <h2
              className={`${league_spartan.className} text-[38px] uppercase leading-[0.95] tracking-tighter text-[#101010] truncate min-w-0 flex-1`}
            >
              {title}
            </h2>
            <span className="shrink-0 bg-[#FF4D00] text-white font-mono text-[10px] font-bold uppercase px-2 py-1 border border-[#101010]">
              {timeRange}
            </span>
          </div>

          {/* Safety Caution Tape Divider */}
          <div
            className="h-2.5 w-full border-y border-[#101010] mb-3.5 shrink-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #E8FF00 0px, #E8FF00 10px, #101010 10px, #101010 20px)",
            }}
          />

          {/* Asymmetric Lookbook Split: Left #1-#3, Right #4-#10 */}
          <div className="grid grid-cols-12 gap-3 flex-1 min-h-0">
            {/* Left Lookbook Column */}
            <div className="col-span-5 flex flex-col justify-between gap-2.5">
              {items.slice(0, 3).map((item, index) => (
                <StreetListItem
                  key={item.id || index}
                  item={item}
                  rank={index + 1}
                  lookbook
                />
              ))}
            </div>

            {/* Right Industrial Spec-Sheet Column */}
            <div className="col-span-7 flex flex-col min-h-0">
              <div className="flex items-center justify-between bg-[#101010] text-white px-2.5 py-1 mb-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em]">
                  ROTATION SPEC // 04-10
                </span>
                <span className="font-mono text-[9px] text-[#E8FF00]">
                  RAW
                </span>
              </div>

              <div className="flex-1 flex flex-col justify-between space-y-1.5">
                {items.slice(3, 10).map((item, index) => (
                  <StreetListItem
                    key={item.id || index + 3}
                    item={item}
                    rank={index + 4}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Industrial Shipping Label Footer */}
          <div className="pt-3 mt-3 border-t-2 border-[#101010] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <SpotifySVG fill="#101010" width={76} height={22} />
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#6E6E68]">
                TEMPOTIFY // ARCHIVE
              </span>
            </div>
            <BarcodeSVG className="w-20 h-5" />
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

StreetCard.displayName = "StreetCard";

export default StreetCard;
