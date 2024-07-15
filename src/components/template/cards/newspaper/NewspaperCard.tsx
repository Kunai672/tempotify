import React from "react";
import SpotifySVG from "@/components/svg/SpotifySVG";
import {
  league_spartan,
  roboto700,
  roboto700_italic,
} from "../../../../../public/fonts";
import dateFormat from "dateformat";

interface NewsPaperCardProps {
  titleStr: string;
  volNo: number;
  timeRangeStr: string;
  topList: any[];
  templateId: string;
  selectedMetric: string;
}

export default function NewspaperCard(props: NewsPaperCardProps) {
  const { titleStr, volNo, timeRangeStr, topList, templateId, selectedMetric } =
    props;

  return (
    <div
      className="artboard w-[540px] h-[960px] relative text-black bg-white"
      style={{ fontFamily: "Arial" }}
      id={templateId}
    >
      <div className="w-full h-full rounded-box p-4 bg-white">
        <div className="flex mb-2 justify-between items-center text-xs">
          <p className="uppercase">
            <b className={roboto700.className}>
              {dateFormat(new Date(), "dddd, mmmm, dd, yyyy")}
            </b>
          </p>
          <p className="uppercase">
            <b className={roboto700.className}>{`Vol. ${volNo}`}</b>
          </p>
        </div>
        <div className="my-2">
          <h3 className="w-full text-center text-7xl font-bold">
            <span className={league_spartan.className}>Tempotify News</span>
          </h3>
        </div>
        <div className="w-full flex justify-between py-3 border-y-2 border-black">
          <p className="text-sm">{timeRangeStr}</p>
          <p className="text-sm">{titleStr}</p>
        </div>

        <div className="my-2">
          <div className="h-max grid grid-cols-2 gap-4">
            <div className="grow overflow-hidden relative">
              <img
                className="absolute top-0 left-0 object-cover"
                src="/images/templates/newspaper/music_square.jpg"
                alt="Unrecognized Woman Covering Her Face behind Black Vinyl Record"
              />
            </div>
            <div className="h-max grid grid-rows-3 gap-4 w-full">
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
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              {topList.length > 3 && (
                <CardSwitcher metric={selectedMetric} data={topList[3]} />
              )}
            </div>
            <div>
              {topList.length > 4 && (
                <CardSwitcher metric={selectedMetric} data={topList[4]} />
              )}
            </div>
          </div>
        </div>

        <div className="my-2">
          <div className="grow overflow-hidden w-full h-[6rem] relative">
            <img
              src="/images/templates/newspaper/music_rect.jpg"
              alt="Strings in piano in light room"
              className="absolute bottom-[-11rem] left-0 object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          {topList.length > 5 &&
            topList.slice(5).map((data, index) => {
              return (
                <div>
                  <CardSwitcher
                    key={data.id}
                    metric={selectedMetric}
                    data={data}
                  />
                </div>
              );
            })}
        </div>

        <div
          className="w-full flex justify-between items-center border-t-2 border-black pt-3 mt-4"
          // style={{ transform: "translateX(-50%)", left: "50%" }}
        >
          <div className="w-1/2">
            <SpotifySVG fill="#000" className="w-auto h-5" />
          </div>
          <div>
            <p className="font-bold" style={{ fontSize: "0.8rem" }}>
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
    <div className="min-h-[72px]">
      <p className="uppercase">
        <b className={roboto700_italic.className}>{artist.name}</b>
      </p>
      <p className="text-xs">Genres: {genres.join(", ") || "No genre"}</p>
      <p className="text-xs">Popularity: {artist.popularity}</p>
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
    <div className="min-h-[72px]">
      <p className="uppercase">
        <b className={roboto700_italic.className}>{track.name}</b>
      </p>
      <p className="text-xs">
        Artists: {Array.from(track.artists || []).join(" ") || "No artist"}
      </p>
      <p className="text-xs">Duration: {track.duration}</p>
    </div>
  );
}
