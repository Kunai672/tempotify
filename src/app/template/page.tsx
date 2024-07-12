"use client";
import React, { useEffect, useState } from "react";
import getTopTracks from "../../../public/utils/spotify/api/getTopTracks";
import SpotifyTimeRange from "../../../public/ts/enums/SpotifyTimeRange";
import { ArrowLeft, ArrowRight } from "lucide-react";
import TrackCard from "@/components/template/TrackCard";
import Navbar from "@/components/main/Navbar";
import TemplateCard from "@/components/template/TemplateCard";
import getTopArtists from "../../../public/utils/spotify/api/getTopArtists";
import getTopGenres from "../../../public/utils/spotify/api/getTopGenres";

// TODO: Generate templates using StableDiffusion
// TODO: Add preview button on template

// TODO: Add template selection functionality
// TODO: Add other metrics to display (Top Artists, Top Genres, etc. from receiptify)
// TODO: Add visualization on stats
// TODO: Add trivia on stats (you listen to obscure artists, you listen to older artists, you like unhappy songs, )

export default function TemplatePage() {
  const [topTracks, setTopTracks] = useState<any[]>([]);
  const [topArtists, setTopArtists] = useState<any[]>([]);
  const [topGenres, setTopGenres] = useState<any[]>([]);
  const [topList, setTopList] = useState<any[]>([]);
  const [selectedMetric, setSelectedMetric] = useState<string>("");
  const [templates, setTemplates] = useState<any[]>([
    {
      title: "White flowers",
      desc: "Background of white flowers blooming.",
      img: {
        src: "/images/templates/white-flowers.jpg",
        alt: "White flower background",
      },
      tags: ["Flowers", "White", "Aesthetic"],
      id: "1",
    },
  ]);
  const [viewIndex, setViewIndex] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState<any | null>(null);

  useEffect(() => {
    const accessToken = localStorage.getItem("access_token");

    if (accessToken) {
      fetchTopTracks(accessToken);
      fetchTopArtists(accessToken);
      // fetchTopGenres(accessToken);
    }
  }, [localStorage]);

  const fetchTopTracks = async (accessToken: string) => {
    if (topTracks.length > 0) {
      return;
    }

    const data = await getTopTracks(
      accessToken,
      SpotifyTimeRange.short_term,
      10,
      0
    );

    if (data) {
      const tracks = data.items;

      const trackSmpl = simplifyTrackList(tracks);

      setTopTracks(trackSmpl);
    }
  };

  const fetchTopArtists = async (accessToken: string) => {
    if (topArtists.length > 0) {
      return;
    }

    const data = await getTopArtists(
      accessToken,
      SpotifyTimeRange.short_term,
      10,
      0
    );

    if (data) {
      const artists = data.items;

      const artistSmpl = simplifyArtists(artists);

      setTopArtists(artistSmpl);
    }
  };

  // const fetchTopGenres = async (accessToken: string) => {
  //   if (topGenres.length > 0) {
  //     return;
  //   }

  //   const data = await getTopGenres(
  //     accessToken,
  //     SpotifyTimeRange.short_term,
  //     10,
  //     0
  //   );

  //   if (data) {
  //     const tracks = data.items;

  //     // const trackSmpl = simplifyTrackList(tracks);

  //     setTopGenres(tracks);
  //   }
  // };

  const simplifyTrackList = (trackList: any[]) => {
    if (trackList.length > 0) {
      return trackList.map((track) => {
        const imgUrl =
          track.album.images.length > 0 ? track.album.images[0].url : "";

        return {
          name: track.name,
          duration: millisToMinutesAndSeconds(track.duration_ms),
          artists: getArtistsAsStr(Array.from(track.artists || [])),
          imgUrl: imgUrl,
          id: track.id,
        };
      });
    }

    return [];
  };

  const simplifyArtists = (artists: any[]) => {
    if (artists.length > 0) {
      return artists.map((artist) => {
        const imgUrl = artist.images.length > 0 ? artist.images[0].url : "";

        return {
          name: artist.name,
          popularity: artist.popularity,
          imgUrl: imgUrl,
          id: artist.id,
        };
      });
    }

    return [];
  };

  const getArtistsAsStr = (artistList: any[]) => {
    if (artistList.length > 0) {
      return artistList
        .map((artist) => {
          return artist.name;
        })
        .join(", ");
    }

    return "";
  };

  const getTopList = (selectedMetric: string) => {
    switch (selectedMetric) {
      case "tracks":
        return topTracks;
      case "artists":
        return topArtists;
      default:
        return [];
    }
  };

  const millisToMinutesAndSeconds = (millis: number) => {
    var minutes = Math.floor(millis / 60000);
    var seconds = Number(((millis % 60000) / 1000).toFixed(0));
    return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {viewIndex === 0 && (
          <TemplateListView
            templates={templates}
            handleNext={() => setViewIndex(viewIndex + 1)}
            handleBack={() => setViewIndex(viewIndex - 1)}
            onSelectTemplate={(template) => {
              if (selectedTemplate && selectedTemplate.id === template.id) {
                setSelectedTemplate(null);
              } else {
                setSelectedTemplate(template);
              }
            }}
            selectedTemplate={selectedTemplate}
          />
        )}
        {viewIndex === 1 && (
          <TopListView
            topList={topList}
            handleNext={() => setViewIndex(viewIndex + 1)}
            handleBack={() => setViewIndex(viewIndex - 1)}
            onSelectMetric={(metric: string) => {
              const topList = getTopList(metric);

              setSelectedMetric(metric);
              setTopList(topList);
            }}
            selectedMetric={selectedMetric}
          />
        )}
      </main>
    </>
  );
}

interface TopListViewProps {
  topList: any[];
  selectedMetric: string;
  handleNext: () => void;
  handleBack?: () => void;
  onSelectMetric: (metric: string) => void;
}

function TopListView(props: TopListViewProps) {
  const { topList, handleNext, handleBack, onSelectMetric, selectedMetric } =
    props;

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
          <div className="artboard artboard-demo bg-primary">
            <ul>
              {topList.map((data, index) => {
                return <li className="bg-primary-content">{data.name}</li>;
              })}
            </ul>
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
            <option disabled selected>
              Select
            </option>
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

interface TemplateListViewProps {
  templates: any[];
  handleNext: () => void;
  handleBack?: () => void;
  onSelectTemplate: (template: any) => void;
  selectedTemplate: any;
}

function TemplateListView(props: TemplateListViewProps) {
  const {
    templates,
    handleNext,
    handleBack,
    onSelectTemplate,
    selectedTemplate,
  } = props;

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
          <h1 className="text-5xl font-bold">Tempotify Templates</h1>
          <p className="py-6">Pick a template below!</p>
        </div>
        <div className="flex items-center">
          <button className="btn btn-success" onClick={handleNext}>
            Select templates <ArrowRight />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-5 w-full items-center justify-center p-8 gap-4">
        {templates.map((template) => {
          const isSelected =
            selectedTemplate && selectedTemplate.id === template.id;

          return (
            <div
              className={`min-w-max min-h-max hover:scale-105 cursor-pointer transition-all ease-in border-2 p-1 rounded-box ${
                isSelected ? " border-primary" : "border-transparent"
              }`}
              onClick={() => onSelectTemplate(template)}
            >
              <TemplateCard template={template} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
