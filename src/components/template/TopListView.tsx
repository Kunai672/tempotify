"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Template from "../../../public/ts/types/Template";
import SpotifyTimeRange from "../../../public/ts/enums/SpotifyTimeRange";
import dateFormat from "dateformat";
import SpotifySVG from "../svg/SpotifySVG";
import NewspaperCard from "./cards/newspaper/NewspaperCard";
import PhotographyCard from "./cards/photography/PhotographyCard";
import * as htmlToImage from "html-to-image";
import { useEffect, useState } from "react";
import NoteCard from "./cards/note/NoteCard";
import PastelPinkCard from "./cards/pastel-pink/PastelPinkCard";
import OnyxCard from "./cards/onyx/OnyxCard";

interface TopListViewProps {
  userData: any | null;
  topList: any[];
  selectedTemplate: Template;
  limit: number;

  handleNext?: () => void;
  handleBack: () => void;

  onSelectMetric: (metric: string) => void;
  selectedMetric: string;
  onSelectTimeRange: (timeRange: string) => void;
  selectedTimeRange: string;
  handleExportImg: (id: string, title: string) => void;
}

export default function TopListView(props: TopListViewProps) {
  const {
    userData,
    topList,
    selectedTemplate,
    limit,

    handleNext,
    handleBack,

    onSelectMetric,
    selectedMetric,
    onSelectTimeRange,
    selectedTimeRange,
    handleExportImg,
  } = props;

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (selectedTemplate.id) {
      setLoading(true);

      setTimeout(() => {
        generatePreview(selectedTemplate.id, "preview-display");
      }, 250);
    }
  }, [selectedTemplate, selectedMetric, selectedTimeRange]);

  const renderTimeRange = (selectedTimeRange: string) => {
    switch (selectedTimeRange) {
      case SpotifyTimeRange.short_term:
        return "Last Month";
      case SpotifyTimeRange.medium_term:
        return "Last 6 Months";
      case SpotifyTimeRange.long_term:
        return "Last Year";
      default:
        return "";
    }
  };

  const renderUserName = (userData: any) => {
    if (userData && userData.display_name) {
      const nameLen = userData.display_name.length;

      if (String(userData.display_name[nameLen - 1]).toLowerCase() === "s") {
        return `${userData.display_name}' `;
      } else {
        return `${userData.display_name}'s `;
      }
    }

    return "User's ";
  };

  const renderMetric = (metric: string) => {
    if (metric === "artists") {
      return "Artists ";
    } else if (metric === "tracks") {
      return "Tracks ";
    } else {
      return "";
    }
  };

  const renderListTitle = (metric: string, limit: number) => {
    if (metric === "artists") {
      return `My Top ${limit} Artists`;
    } else if (metric === "tracks") {
      return `My Top ${limit} Tracks`;
    } else {
      return "";
    }
  };

  const renderTemplateComponent = (
    selectedTemplate: Template,
    selectedMetric: string,
    titleStr: string,
    volNo: number,
    timeRangeStr: string,
    topList: any[]
  ) => {
    if (selectedTemplate.id === "newspaper-1") {
      return (
        <NewspaperCard
          titleStr={titleStr}
          volNo={volNo}
          timeRangeStr={timeRangeStr}
          topList={topList}
          templateId={selectedTemplate.id}
          selectedMetric={selectedMetric}
        />
      );
    } else if (selectedTemplate.id === "polaroid-1") {
      return (
        <PhotographyCard
          titleStr={titleStr}
          volNo={volNo}
          timeRangeStr={timeRangeStr}
          topList={topList}
          templateId={selectedTemplate.id}
          selectedMetric={selectedMetric}
        />
      );
    } else if (selectedTemplate.id === "note-1") {
      return (
        <NoteCard
          titleStr={titleStr}
          volNo={volNo}
          timeRangeStr={timeRangeStr}
          topList={topList}
          templateId={selectedTemplate.id}
          selectedMetric={selectedMetric}
        />
      );
    } else if (selectedTemplate.id === "pink-1") {
      return (
        <PastelPinkCard
          titleStr={titleStr}
          volNo={volNo}
          timeRangeStr={timeRangeStr}
          topList={topList}
          templateId={selectedTemplate.id}
          selectedMetric={selectedMetric}
        />
      );
    } else if (selectedTemplate.id === "onyx-1") {
      return (
        <OnyxCard
          titleStr={titleStr}
          volNo={volNo}
          timeRangeStr={timeRangeStr}
          topList={topList}
          templateId={selectedTemplate.id}
          selectedMetric={selectedMetric}
        />
      );
    }
  };

  const generatePreview = (id: string, imgNodeId: string) => {
    const node = document.getElementById(id);
    const imgNode = document.getElementById(imgNodeId);

    if (node) {
      htmlToImage.toJpeg(node).then((dataUrl: string) => {
        if (imgNode && imgNode.tagName === "IMG") {
          const imageElem = imgNode as HTMLImageElement;

          imageElem.src = dataUrl;
        }
      });
    }
  };

  return (
    <div className="mt-8 mb-20 max-w-6xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 pb-6 border-b border-white/[0.08]">
        <div>
          <h1 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Your Tempotify Art
          </h1>
          <p className="text-white/60 text-sm mt-1">
            Fine-tune your time capsule and export your high-resolution image.
          </p>
        </div>
        <div>
          <button
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.05] border border-white/10 text-white/80 hover:text-white hover:bg-white/[0.08] hover:border-white/20 text-xs font-medium transition-all"
            onClick={handleBack}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Switch Aesthetic</span>
          </button>
        </div>
      </div>

      <div className="flex justify-center items-center flex-col-reverse lg:flex-row gap-10">
        <div className="w-0 h-0 overflow-hidden">
          {renderTemplateComponent(
            selectedTemplate,
            selectedMetric,
            renderListTitle(selectedMetric, limit),
            1,
            renderTimeRange(selectedTimeRange),
            topList
          )}
        </div>

        {/* Preview Frame */}
        <div className="w-full max-w-sm aspect-[9/16] relative rounded-3xl p-2 bg-gradient-to-b from-white/15 via-white/[0.04] to-transparent border border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl">
          <img
            id="preview-display"
            alt="Rendered preview"
            onLoad={() => setLoading(false)}
            className={`w-full h-full object-contain rounded-2xl ${loading ? "hidden" : "block"}`}
          />
          {loading && (
            <div className="h-full w-full rounded-2xl flex flex-col items-center justify-center gap-3 bg-black/60">
              <span className="loading loading-spinner text-[#1DB954] loading-lg"></span>
              <span className="text-xs text-white/60 font-mono">Rendering artwork...</span>
            </div>
          )}
        </div>

        {/* Control Panel */}
        <div className="w-full max-w-sm rounded-3xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-6 md:p-8">
          <span className="text-xs font-mono uppercase tracking-wider text-[#1DB954]">
            Configuration
          </span>
          <h2 className="text-2xl font-bold text-white mt-1 mb-6">
            Customize
          </h2>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-white/70 mb-2">
                Metric to Display
              </label>
              <select
                className="select select-bordered w-full rounded-xl bg-black/50 border-white/10 text-white text-xs focus:border-[#1DB954] focus:outline-none"
                onChange={(e) => onSelectMetric(e.target.value)}
                value={selectedMetric}
              >
                <option value="artists">Top Artists</option>
                <option value="tracks">Top Tracks</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/70 mb-2">
                Time Horizon
              </label>
              <select
                className="select select-bordered w-full rounded-xl bg-black/50 border-white/10 text-white text-xs focus:border-[#1DB954] focus:outline-none"
                onChange={(e) => onSelectTimeRange(e.target.value)}
                value={selectedTimeRange}
              >
                <option value={SpotifyTimeRange.short_term}>Last Month (4 Weeks)</option>
                <option value={SpotifyTimeRange.medium_term}>Last 6 Months</option>
                <option value={SpotifyTimeRange.long_term}>Last Year (All Time)</option>
              </select>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex flex-col gap-3">
              <button
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1DB954] text-black font-semibold text-sm tracking-tight hover:bg-[#1ed760] hover:shadow-[0_0_25px_rgba(29,185,84,0.4)] transition-all active:scale-98"
                onClick={() =>
                  handleExportImg(
                    selectedTemplate.id,
                    renderListTitle(selectedMetric, limit)
                  )
                }
              >
                Download JPEG Artwork
              </button>

              <button
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-white/70 hover:text-white hover:bg-white/[0.08] text-xs font-medium transition-all"
                onClick={() => {
                  if (selectedTemplate.id) {
                    setLoading(true);
                    setTimeout(() => {
                      generatePreview(selectedTemplate.id, "preview-display");
                    }, 250);
                  }
                }}
              >
                Refresh Preview
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
