import { ArrowLeft, ArrowRight } from "lucide-react";
import Template from "../../../public/ts/types/Template";

interface TopListViewProps {
  topList: any[];
  selectedMetric: string;
  selectedTemplate: Template;
  handleNext: () => void;
  handleBack?: () => void;
  onSelectMetric: (metric: string) => void;
}

export default function TopListView(props: TopListViewProps) {
  const {
    topList,
    handleNext,
    handleBack,
    onSelectMetric,
    selectedMetric,
    selectedTemplate,
  } = props;

  const renderTopList = (selectedMetric: string, topList: any[]) => {
    if (selectedMetric === "artists") {
      return topList.map((data, index) => {});
    } else if (selectedMetric === "tracks") {
    } else {
      return [];
    }
  };

  return (
    <div>
      <div className="flex justify-between px-4">
        {handleBack && (
          <div className="flex items-center">
            <button className="btn btn-success" onClick={handleBack}>
              <ArrowLeft /> Back to track list
            </button>
          </div>
        )}
        <div className="text-center mt-10">
          <h1 className="text-5xl font-bold">Your Top 10 Tracks List</h1>
          <p className="py-6">
            Tracks that you know and love are listed below:
          </p>
        </div>
        <div className="flex items-center">
          <button className="btn btn-success opacity-0" onClick={handleNext}>
            Select templates <ArrowRight />
          </button>
        </div>
      </div>
      <div className="flex justify-center gap-8">
        <div>
          <div className="artboard artboard-demo phone-1 relative bg-transparent">
            <img
              src={selectedTemplate.img.src}
              alt={selectedTemplate.img.alt}
              className="absolute top-0 left-0 object-cover -z-10 h-full w-full"
              style={{ borderRadius: "inherit" }}
            />
            <div
              className="w-4/5 h-[90%] rounded-box p-4 text-white"
              style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
            >
              <h3 className="w-full text-center text-2xl uppercase">
                Tempotify
              </h3>
              <ul>
                {topList.map((data, index) => {
                  return <li>{data.name}</li>;
                })}
              </ul>
            </div>
          </div>
        </div>
        <div>
          <h2>Customize your template: </h2>
          <p>Top things to show:</p>
          <select
            className="select select-primary w-full max-w-xs"
            onChange={(e) => onSelectMetric(e.target.value)}
            value={selectedMetric}
          >
            <option selected>Select</option>
            <option value="artists">Top Artists</option>
            <option value="tracks">Top Tracks</option>
          </select>
        </div>
      </div>
      {/* <div className="grid grid-cols-5 w-full items-center justify-center p-8 gap-4">
        {topList.map((track, index) => {
          return <TrackCard key={track.id} track={track} />;
        })}
      </div> */}
    </div>
  );
}
