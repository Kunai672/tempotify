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
    <div className="mt-10 mb-20">
      <div className="relative">
        <div className="text-center">
          <h1 className="text-5xl font-bold">Your Tempotify List</h1>
          <p className="py-6">
            Tracks that you know and love are listed below:
          </p>
        </div>
        <div className="static w-full justify-start mt-4 lg:mt-0 lg:absolute lg:w-max top-1/3 left-4 -translate-y-1/2 flex items-center">
          <button className="btn btn-success" onClick={handleBack}>
            <ArrowLeft /> Back to templates list
          </button>
        </div>
      </div>
      <div className="flex justify-center items-center flex-col-reverse md:flex-row gap-8">
        {/* {renderTemplateComponent(
          selectedTemplate,
          selectedMetric,
          renderListTitle(selectedMetric, limit),
          1,
          renderTimeRange(selectedTimeRange),
          topList
        )} */}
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
        <div className="w-5/6 max-w-96 aspect-[9/16] relative">
          <img
            id="preview-display"
            onLoad={() => setLoading(false)}
            className={loading ? "hidden" : "block"}
          />
          {loading && (
            <div className="h-full w-full border-primary border-1 rounded-lg">
              <span className="loading loading-spinner loading-lg absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
            </div>
          )}
        </div>
        <div className="w-max text-center md:text-left">
          <h2 className="text-xl font-bold mb-5">Customize your template: </h2>
          <div className="mb-4">
            <p className="mb-2">Top things to show:</p>
            <select
              className="select select-primary w-full max-w-xs"
              onChange={(e) => onSelectMetric(e.target.value)}
              value={selectedMetric}
            >
              <option value="" disabled>
                Select
              </option>
              <option value="artists">Top Artists</option>
              <option value="tracks">Top Tracks</option>
            </select>
          </div>
          <div className="mb-4">
            <p className="mb-2">Time Range:</p>
            <select
              className="select select-primary w-full max-w-xs"
              onChange={(e) => onSelectTimeRange(e.target.value)}
              value={selectedTimeRange}
            >
              <option value="" disabled>
                Select
              </option>
              <option value={SpotifyTimeRange.short_term}>Last Month</option>
              <option value={SpotifyTimeRange.medium_term}>Last 6 Month</option>
              <option value={SpotifyTimeRange.long_term}>Last Year</option>
            </select>
          </div>
          <div className="mb-4 flex justify-between gap-2">
            <button
              className="btn btn-primary"
              onClick={() =>
                handleExportImg(
                  selectedTemplate.id,
                  renderListTitle(selectedMetric, limit)
                )
              }
            >
              Save as Image
            </button>
            <button
              className="btn btn-neutral"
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
  );
}
