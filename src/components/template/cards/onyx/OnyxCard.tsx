import React from "react";
import SpotifySVG from "@/components/svg/SpotifySVG";
import dateFormat from "dateformat";
import { Disc3, Sparkles } from "lucide-react";

interface OnyxCardProps {
  titleStr: string;
  volNo: number;
  timeRangeStr: string;
  topList: any[];
  templateId: string;
  selectedMetric: string;
}

export default function OnyxCard(props: OnyxCardProps) {
  const { titleStr, volNo, timeRangeStr, topList, templateId, selectedMetric } = props;

  return (
    <div
      className="artboard w-[540px] h-[960px] relative text-[#EDEDED] bg-[#0a0a0b] overflow-hidden flex flex-col p-8 select-none"
      id={templateId}
      style={{
        boxShadow: "0 0 50px rgba(0,0,0,0.8)",
      }}
    >
      {/* Background ambient radial gradients */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(29,185,84,0.18)_0%,rgba(10,10,10,0)_70%)] blur-[60px]" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(29,185,84,0.12)_0%,rgba(10,10,10,0)_70%)] blur-[60px]" />

      {/* Top Header Row */}
      <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-full bg-[#1DB954] flex items-center justify-center text-black font-bold">
            <Disc3 className="w-4 h-4 animate-spin [animation-duration:10s]" />
          </div>
          <span className="font-bold text-sm tracking-widest text-white uppercase">
            Tempotify // Onyx
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-white/70">
            {dateFormat(new Date(), "mmm dd, yyyy")}
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold">
            VOL. {volNo}
          </span>
        </div>
      </div>

      {/* Main Title Banner */}
      <div className="relative z-10 mt-6 mb-4">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#1DB954] mb-1">
          <Sparkles className="w-3 h-3" />
          <span>{timeRangeStr}</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight text-white uppercase">
          {titleStr}
        </h2>
      </div>

      {/* Track / Artist List (Top 10) */}
      <div className="relative z-10 flex-1 flex flex-col justify-between py-2 space-y-2">
        {topList.slice(0, 10).map((item, index) => {
          const rank = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;
          const isTrack = selectedMetric === "tracks";
          const title = isTrack ? item.name : item.name;
          const subtitle = isTrack
            ? item.artists?.map((a: any) => a.name).join(", ")
            : item.genres?.slice(0, 2).join(" • ") || "Artist";
          const imageUrl = isTrack
            ? item.album?.images?.[1]?.url || item.album?.images?.[0]?.url
            : item.images?.[1]?.url || item.images?.[0]?.url;

          return (
            <div
              key={item.id || index}
              className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-md"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <span className="font-mono text-xs font-bold text-emerald-400/80 w-5 text-right">
                  {rank}
                </span>

                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt={title}
                    className="w-10 h-10 rounded-lg object-cover border border-white/10 shrink-0"
                  />
                )}

                <div className="truncate">
                  <p className="font-semibold text-xs text-white truncate max-w-[280px]">
                    {title}
                  </p>
                  <p className="text-[10px] text-white/50 truncate max-w-[280px] mt-0.5">
                    {subtitle}
                  </p>
                </div>
              </div>

              {/* Graphic Soundbars or popularity indicator */}
              <div className="shrink-0 flex items-center gap-1 pl-2">
                <span className="w-0.5 h-3 bg-emerald-500/40 rounded-full" />
                <span className="w-0.5 h-5 bg-emerald-400 rounded-full" />
                <span className="w-0.5 h-2 bg-emerald-500/60 rounded-full" />
                <span className="w-0.5 h-4 bg-emerald-400/80 rounded-full" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Cyber Digital Receipt Footer */}
      <div className="relative z-10 pt-4 mt-auto border-t border-white/[0.08] flex items-center justify-between text-xs text-white/60">
        <div className="flex items-center gap-2">
          <SpotifySVG width={20} height={20} fill="#1DB954" />
          <span className="font-medium text-white/80">Spotify Listening History</span>
        </div>

        <div className="flex items-center gap-4 font-mono text-[11px]">
          <span className="text-white/40">tempotify.app</span>
          <span className="px-2 py-0.5 rounded bg-white/[0.06] text-emerald-400 border border-white/10">
            LOSSLESS
          </span>
        </div>
      </div>
    </div>
  );
}
