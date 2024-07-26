import React from "react";
import SpotifySVG from "@/components/svg/SpotifySVG";
import { poppins, poppins600 } from "../../../../../public/fonts";
import dateFormat from "dateformat";
import {
  Camera,
  ChevronLeft,
  CircleCheck,
  CircleEllipsis,
  Highlighter,
  ListChecks,
  SquarePen,
} from "lucide-react";

interface NoteCardProps {
  titleStr: string;
  volNo: number;
  timeRangeStr: string;
  topList: any[];
  templateId: string;
  selectedMetric: string;
}

export default function NoteCard(props: NoteCardProps) {
  const { titleStr, volNo, timeRangeStr, topList, templateId, selectedMetric } =
    props;

  return (
    <div
      className={
        "artboard w-[540px] h-[960px] relative text-black" +
        ` ${poppins.className}`
      }
      style={{ backgroundColor: "#F9F9F9" }}
      id={templateId}
    >
      <div className="w-full h-full rounded-box p-4 flex flex-col">
        <div className="flex justify-between mt-4">
          <div className="flex w-max">
            <ChevronLeft color="#dfba5e" />
            <p style={{ color: "#dfba5e" }}>Tempotify</p>
          </div>
          <div className="flex w-max">
            <ListChecks color="#dfba5e" className="mx-2" />
            <Camera color="#dfba5e" className="mx-2" />
            <Highlighter color="#dfba5e" className="mx-2" />
            <CircleEllipsis color="#dfba5e" className="mx-2" />
            <SquarePen color="#dfba5e" className="mx-2" />
          </div>
        </div>
        <div className="w-full pt-8 px-4 mt-2">
          <h3 className={`${poppins600.className} text-4xl mb-2`}>
            {titleStr}
          </h3>
          <p className="text-xl">{timeRangeStr}</p>
          <div className="mt-4">
            {topList.map((data, index) => {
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
          className="w-full flex justify-between items-center pt-3 mt-auto"
          style={{ borderColor: "#dfba5e" }}
        >
          <div className="w-1/2">
            <SpotifySVG fill="#dfba5e" className="w-auto h-5" />
          </div>
          <div>
            <p
              className="font-bold"
              style={{ fontSize: "0.8rem", color: "#dfba5e" }}
            >
              Tempotify
            </p>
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
    <div className="min-h-[72px] flex items-start">
      <div style={{ marginTop: "0.1rem" }} className="mr-1">
        <CircleCheck color="#fff" fill="#dfba5e" />
      </div>
      <div>
        <p className={`${poppins600.className} uppercase`}>
          <b>{artist.name}</b>
        </p>
        <p className="text-xs">Genres: {genres.join(", ") || "No genre"}</p>
        <p className="text-xs">Popularity: {artist.popularity}</p>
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
    <div className="min-h-[72px] flex items-start">
      <div style={{ marginTop: "0.1rem" }} className="mr-1">
        <CircleCheck color="#fff" fill="#dfba5e" />
      </div>
      <div>
        <p className={`${poppins600.className} uppercase`}>
          <b>{track.name}</b>
        </p>
        <p className="text-xs">
          Artists: {Array.from(track.artists || []).join(" ") || "No artist"}
        </p>
        <p className="text-xs">Duration: {track.duration}</p>
      </div>
    </div>
  );
}
