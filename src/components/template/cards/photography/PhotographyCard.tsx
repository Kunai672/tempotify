import React from "react";
import SpotifySVG from "@/components/svg/SpotifySVG";
import {
  indie_flower,
  roboto700_italic,
  roboto400,
} from "../../../../../public/fonts";

interface PhotographyCardProps {
  titleStr: string;
  volNo: number;
  timeRangeStr: string;
  topList: any[];
  templateId: string;
  selectedMetric: string;
}

export default function PhotographyCard(props: PhotographyCardProps) {
  const { titleStr, volNo, timeRangeStr, topList, templateId, selectedMetric } =
    props;

  return (
    <div
      className={
        "artboard w-[540px] h-[960px] relative text-black " +
        indie_flower.className
      }
      id={templateId}
    >
      <div className="w-full h-full rounded-none p-4 bg-gray-200">
        <div className="h-full flex flex-col justify-between">
          <div className="mt-2 mb-4 flex items-baseline">
            <h3 className="w-max text-left text-5xl mr-2">
              <span>{titleStr}...</span>
            </h3>
            <p className="text-lg text-right">({timeRangeStr})</p>
          </div>

          <div className="grid grow grid-cols-3">
            <div className="grid grid-rows-3 gap-1 mr-1">
              {topList.slice(0, 3).map((data, index) => {
                return (
                  <CardSwitcher
                    key={data.id}
                    metric={selectedMetric}
                    data={data}
                  />
                );
              })}
            </div>
            <div className="grid grid-rows-4 gap-1 mr-1">
              {topList.slice(3, 7).map((data, index) => {
                return (
                  <CardSwitcher
                    key={data.id}
                    metric={selectedMetric}
                    data={data}
                  />
                );
              })}
            </div>
            <div className="grid grid-rows-3 gap-1">
              {topList.slice(7, 10).map((data, index) => {
                return (
                  <CardSwitcher
                    key={data.id}
                    metric={selectedMetric}
                    data={data}
                  />
                );
              })}
            </div>
          </div>

          <div
            className="w-full flex justify-between items-center border-black pt-3 mt-4"
            // style={{ transform: "translateX(-50%)", left: "50%" }}
          >
            <div className="w-1/2">
              <SpotifySVG fill="#000" className="w-auto h-5" />
            </div>
            <div>
              <p className="font-bold" style={{ fontSize: "1rem" }}>
                Tempotify
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CardSwitcherProps {
  metric: string;
  data: any;
}

function CardSwitcher(props: CardSwitcherProps) {
  if (props.metric === "artists") {
    return <ArtistCard artist={props.data} />;
  } else if (props.metric === "tracks") {
    return <TrackCard track={props.data} />;
  }
}

interface ArtistCardProps {
  artist: {
    name: string;
    popularity: number;
    imgUrl: string;
    id: string;
    genres: string[];
  };
}

function ArtistCard(props: ArtistCardProps) {
  const { artist } = props;
  const genres = Array.from(artist.genres || []) as string[];

  return (
    <div
      className={
        "card rounded-none bg-white border border-gray-300 text-black w-full h-full shadow-xl overflow-hidden p-2 flex flex-col"
      }
    >
      <div className="relative w-full overflow-hidden h-4/5">
        <figure className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {artist.imgUrl ? (
            <img
              src={artist.imgUrl}
              alt={`${artist.name}'s image`}
              className="w-40 object-cover aspect-square"
              style={{ maxWidth: "unset" }}
            />
          ) : (
            <div className="bg-black w-40 h-40"></div>
          )}
        </figure>
      </div>
      <div className="grow flex flex-col justify-center">
        <h4 className="text-center text-xl ">
          <b className={indie_flower.className}>{artist.name}</b>
        </h4>
        {/* <p className="text-center text-xs ">
          Genres: {genres.join(", ") || "No genre"}
        </p> */}
        {/* <p className="text-center text-xs ">
          Popularity: {artist.popularity}
        </p> */}
      </div>
    </div>
  );
}

interface TrackCardProps {
  track: {
    name: string;
    duration: string;
    artists: string[];
    imgUrl: string;
    id: string;
  };
}

function TrackCard(props: TrackCardProps) {
  const { track } = props;

  return (
    <div
      className={
        "card rounded-none bg-white border border-gray-300 text-black w-full h-full shadow-xl overflow-hidden p-2 flex flex-col"
      }
    >
      <div className="relative w-full overflow-hidden h-4/5">
        <figure className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {track.imgUrl ? (
            <img
              src={track.imgUrl}
              alt={`${track.name}'s image`}
              className="w-40 object-cover aspect-square"
              style={{ maxWidth: "unset" }}
            />
          ) : (
            <div className="bg-black w-40 h-40"></div>
          )}
        </figure>
      </div>
      <div className="grow flex flex-col justify-center">
        <h4 className="text-center text-xl ">
          <b className={indie_flower.className}>{track.name}</b>
        </h4>
        <p className="text-center text-xs ">
          <span className={roboto400.className}>
            {Array.from(track.artists || []).join(", ") || "No artists"}
          </span>
        </p>
        {/* <p className="text-center text-xs ">
          Popularity: {artist.popularity}
        </p> */}
      </div>
    </div>
  );
}
