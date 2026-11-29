import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import Gta6ListItem from "../../shared/Gta6ListItem";
import { league_spartan, poppins, poppins600 } from "@/public/fonts";
import dateFormat from "dateformat";

interface Gta6CardProps extends Omit<BaseTemplateProps, "children"> {}

function ViceSunsetSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 110" className={className} fill="none">
      <defs>
        <linearGradient id="viceSun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD166" />
          <stop offset="55%" stopColor="#FF5E7E" />
          <stop offset="100%" stopColor="#FF2E97" />
        </linearGradient>
        <mask id="sunStripes">
          <rect x="0" y="0" width="220" height="110" fill="white" />
          <rect x="0" y="56" width="220" height="4" fill="black" />
          <rect x="0" y="68" width="220" height="5" fill="black" />
          <rect x="0" y="81" width="220" height="6" fill="black" />
          <rect x="0" y="95" width="220" height="8" fill="black" />
        </mask>
      </defs>
      <circle cx="155" cy="65" r="46" fill="url(#viceSun)" mask="url(#sunStripes)" opacity="0.85" />
      {/* Palm silhouette */}
      <path
        d="M196 110C194 82 186 58 175 40C168 38 158 42 150 48C158 38 166 34 174 34C164 26 154 24 143 27C154 20 165 20 176 28C173 18 168 10 161 5C171 9 178 17 181 28C188 18 197 14 207 15C197 19 190 25 184 34C194 31 204 33 213 40C202 38 192 38 183 42C194 60 202 84 204 110Z"
        fill="#11041E"
      />
    </svg>
  );
}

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
      className={`text-white bg-[#140524] select-none overflow-hidden ${poppins.className}`}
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
          className="w-full h-full relative overflow-hidden p-5 flex flex-col"
          style={{
            background:
              "linear-gradient(175deg, #190530 0%, #4A0D4E 35%, #8C1B5B 68%, #1A0629 100%)",
          }}
        >
          {/* Retro Outrun Sun + Palm Silhouette */}
          <ViceSunsetSVG className="pointer-events-none absolute top-4 right-0 w-56 h-28 opacity-90" />

          {/* Subtle CRT scanlines */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, #000 0px, #000 1px, transparent 1px, transparent 3px)",
            }}
          />

          {/* Top Radio Tuner Header */}
          <div className="relative z-10 flex items-center justify-between pb-2.5 border-b border-[#00F0FF]/35">
            <div className="flex items-center gap-2">
              <span
                className={`${league_spartan.className} px-2 py-0.5 bg-[#00F0FF] text-[#140524] text-xs tracking-wider rounded-sm`}
              >
                VICE FM
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFD166]">
                98.6 • LEONIDA
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00F0FF]">
              VOL.{volNo} • {dateFormat(new Date(), "mm/dd/yy")}
            </span>
          </div>

          {/* Title Block */}
          <div className="relative z-10 mt-3 mb-3">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#00F0FF] mb-0.5">
              {timeRange}
            </p>
            <h2
              className={`${league_spartan.className} text-[34px] uppercase leading-tight tracking-tight text-white italic truncate`}
              style={{
                textShadow: "3px 3px 0 #FF2E97, -1px -1px 0 #00F0FF",
              }}
            >
              {title}
            </h2>
          </div>

          {/* #1 Headliner Radio Banner */}
          {items.length > 0 && (
            <div className="relative z-10 mb-3">
              <Gta6ListItem item={items[0]} rank={1} headliner />
            </div>
          )}

          {/* #2 - #10 in 3x3 Neon Cover-Art Grid */}
          <div className="relative z-10 grid grid-cols-3 gap-2.5 flex-1 content-start">
            {items.slice(1, 10).map((item, index) => (
              <Gta6ListItem
                key={item.id || index + 1}
                item={item}
                rank={index + 2}
              />
            ))}
          </div>

          {/* Footer */}
          <div className="relative z-10 pt-2.5 mt-auto border-t border-[#FF2E97]/40 flex items-center justify-between">
            <SpotifySVG fill="#00F0FF" width={78} height={22} />
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#FFD166]">
              TEMPOTIFY // VICE CITY
            </span>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

Gta6Card.displayName = "Gta6Card";

export default Gta6Card;
