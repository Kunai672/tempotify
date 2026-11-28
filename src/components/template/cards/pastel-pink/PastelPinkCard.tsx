import React from "react";
import SpotifySVG from "@/components/svg/SpotifySVG";
import {
  modak,
  roboto400,
  poppins600,
  poppins,
} from "../../../../../public/fonts";

interface PastelPinkCardProps {
  titleStr: string;
  volNo: number;
  timeRangeStr: string;
  topList: any[];
  templateId: string;
  selectedMetric: string;
}

export default function PastelPinkCard(props: PastelPinkCardProps) {
  const { titleStr, volNo, timeRangeStr, topList, templateId, selectedMetric } =
    props;

  return (
    <div
      className={
        "artboard w-[540px] h-[960px] relative text-black " + modak.className
      }
      id={templateId}
    >
      {/* #FFD1DC */}
      {/* #FE2A92 */}
      {/* #ff0080 */}
      <div className="w-full h-full rounded-none bg-[#FFF0CC] relative overflow-hidden">
        <div className="h-full flex flex-col justify-between relative">
          <div
            className="flex flex-col items-center justify-center text-center absolute h-full left-1/2 -translate-x-1/2 z-10 py-8 px-4 w-full"
            style={{ background: "rgba(0, 0, 0, 0.45)" }}
            // style={{ background: "rgba(254,42,146, 0.7)" }}
            // style={{ background: "rgba(30, 184, 84, 0.7)" }}
            // style={{ background: "rgba(77, 4, 136, 0.8)" }}
          >
            <div className="relative mb-4">
              <h3
                className="w-[30rem] text-[5rem] text-[#FE2A92]"
                style={{ lineHeight: "1" }}
              >
                <span>{titleStr}</span>
              </h3>
              <h3
                className="w-[30rem] text-[5rem] text-transparent"
                style={{
                  WebkitTextStroke: "white",
                  WebkitTextStrokeWidth: "2px",
                  position: "absolute",
                  top: "-3px",
                  left: "-5px",
                  lineHeight: "1",
                }}
              >
                <span>{titleStr}</span>
              </h3>
            </div>

            <p
              className={`text-sm text-center text-white ${poppins600.className} -mt-4 mb-8`}
            >
              {timeRangeStr.toUpperCase()}
            </p>

            <div>
              {topList.map((data, index) => {
                if (selectedMetric === "artists") {
                  const artist = data;

                  const genres = Array.from(artist.genres || []) as string[];

                  return (
                    <div key={data.id || index} className="mb-5">
                      <div className="relative w-full">
                        <h4 className="text-center text-xl w-full text-[#FE2A92]">
                          <b className={modak.className}>{artist.name}</b>
                        </h4>
                        <h4
                          className="text-center text-xl w-full text-transparent"
                          style={{
                            WebkitTextStroke: "white",
                            WebkitTextStrokeWidth: "1px",
                            position: "absolute",
                            top: "-2px",
                            left: "calc(50% - 3px)",
                            transform: "translateX(-50%)",
                          }}
                        >
                          <b className={modak.className}>{artist.name}</b>
                        </h4>
                      </div>
                      <p className="text-center text-xs text-white">
                        <span className={poppins.className}>
                          {genres.join(", ") || "No genre"}
                        </span>
                      </p>
                    </div>
                  );
                } else if (selectedMetric === "tracks") {
                  const track = data;

                  return (
                    <div key={track.id || index} className="mb-5">
                      <div className="relative w-full">
                        <h4 className="text-center text-xl w-full text-[#FE2A92]">
                          <b className={modak.className}>{track.name}</b>
                        </h4>
                        <h4
                          className="text-center text-xl w-full text-transparent"
                          style={{
                            WebkitTextStroke: "white",
                            WebkitTextStrokeWidth: "1px",
                            position: "absolute",
                            top: "-2px",
                            left: "calc(50% - 3px)",
                            transform: "translateX(-50%)",
                          }}
                        >
                          <b className={modak.className}>{track.name}</b>
                        </h4>
                      </div>
                      <p className="text-center text-xs text-white">
                        <span className={poppins.className}>
                          {Array.from(track.artists || []).join(", ") ||
                            "No artists"}
                        </span>
                      </p>
                    </div>
                  );
                }
              })}
            </div>
          </div>

          <div className="relative grow grid grid-cols-3 gap-4 w-[120%] left-[-10%]">
            <div className="grid grid-rows-4 gap-4 h-full relative top-[-10%]">
              {topList
                .slice(0, 4)
                .concat(topList.slice(0, 1))
                .map((data, index) => {
                  return (
                    <CardSwitcher
                      key={data.id}
                      metric={selectedMetric}
                      data={data}
                      className="bg-[#ff6b8d]"
                    />
                  );
                })}
            </div>

            <div className="grid grid-rows-4 gap-4 h-full relative top-[-2%]">
              {topList
                .slice(4, 8)
                .concat(topList.slice(4, 5))
                .map((data, index) => {
                  return (
                    <CardSwitcher
                      key={data.id}
                      metric={selectedMetric}
                      data={data}
                      className="bg-[#4d0488]"
                    />
                  );
                })}
            </div>

            <div className="grid grid-rows-4 gap-4 h-full relative top-[-10%]">
              {topList
                .slice(8)
                .concat(topList.slice(0, 2), topList.slice(8, 9))
                .map((data, index) => {
                  return (
                    <CardSwitcher
                      key={data.id}
                      metric={selectedMetric}
                      data={data}
                      className="bg-[#ff6b8d]"
                    />
                  );
                })}
            </div>
          </div>

          <div
            className="absolute bottom-0 left-0 z-10 w-full flex justify-between items-center pt-3 mt-4 px-4 pb-4"
            // style={{ background: "rgba(254,42,146, 0.7)" }}
          >
            <div className="w-1/2">
              <SpotifySVG fill="#fff" className="w-auto h-5" />
            </div>
            <div>
              <p
                className={poppins600.className}
                style={{ fontSize: "0.75rem", color: "#fff" }}
              >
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
  className?: string;
  style?: any;
}

function CardSwitcher(props: CardSwitcherProps) {
  if (props.metric === "artists") {
    return (
      <ArtistCard
        artist={props.data}
        className={props.className}
        style={props.style}
      />
    );
  } else if (props.metric === "tracks") {
    return (
      <TrackCard
        track={props.data}
        className={props.className}
        style={props.style}
      />
    );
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
  className?: string;
  style?: any;
}

function ArtistCard(props: ArtistCardProps) {
  const { artist, className, style } = props;
  const genres = Array.from(artist.genres || []) as string[];

  return (
    <div
      className={`card w-full h-full shadow-xl flex flex-col ${
        className ? className : ""
      }`}
      style={style}
    >
      <div className="relative w-full h-full">
        <figure className="w-full h-full">
          {artist.imgUrl ? (
            <img
              src={artist.imgUrl}
              alt={`${artist.name}'s image`}
              className="w-full h-full object-cover rounded-2xl opacity-70"
              style={{
                maxWidth: "unset",
                aspectRatio: "8 / 9",
                filter: "grayscale(100%)",
              }}
            />
          ) : (
            <div
              className="bg-white w-full h-full object-cover rounded-2xl opacity-70"
              style={{
                maxWidth: "unset",
                aspectRatio: "8 / 9",
                filter: "grayscale(100%)",
              }}
            ></div>
          )}
        </figure>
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
  className?: string;
  style?: any;
}

function TrackCard(props: TrackCardProps) {
  const { track, className, style } = props;

  return (
    <div
      className={`card w-full h-full shadow-xl flex flex-col ${
        className ? className : ""
      }`}
      style={style}
    >
      <div className="relative w-full h-full">
        <figure className="w-full h-full">
          {track.imgUrl ? (
            <img
              src={track.imgUrl}
              alt={`${track.name}'s image`}
              className="w-full h-full object-cover rounded-2xl opacity-70"
              style={{
                maxWidth: "unset",
                aspectRatio: "8 / 9",
                filter: "grayscale(100%)",
              }}
            />
          ) : (
            <div
              className="bg-white w-full h-full object-cover rounded-2xl opacity-70"
              style={{
                maxWidth: "unset",
                aspectRatio: "8 / 9",
                filter: "grayscale(100%)",
              }}
            ></div>
          )}
        </figure>
      </div>
    </div>
  );
}
