"use client";
import React, { useEffect, useState } from "react";
import getTopTracks from "../../../public/utils/spotify/api/getTopTracks";
import SpotifyTimeRange from "../../../public/ts/enums/SpotifyTimeRange";
import { ArrowLeft, ArrowRight } from "lucide-react";
import TrackCard from "@/components/template/TrackCard";
import Navbar from "@/components/main/Navbar";
import TemplateCard from "@/components/template/TemplateCard";

// TODO: Generate templates using StableDiffusion
// TODO: Add preview button on template
// TODO: Add template selection functionality
// TODO: Add other metrics to display (Top Artists, Top Genres, etc. from receiptify)
// TODO: Add visualization on stats
// TODO: Add trivia on stats (you listen to obscure artists, you listen to older artists, you like unhappy songs, )

export default function TemplatePage() {
  const [topTracks, setTopTracks] = useState<any[]>([]);
  const [templates, setTemplates] = useState<any[]>([
    {
      title: "White flowers",
      desc: "Background of white flowers blooming.",
      img: {
        src: "/images/templates/white-flowers.jpg",
        alt: "White flower background",
      },
      tags: ["Flowers", "White", "Aesthetic"],
    },
  ]);
  const [viewIndex, setViewIndex] = useState(0);

  useEffect(() => {
    const accessToken = localStorage.getItem("access_token");

    if (accessToken) {
      fetchTopTracks(accessToken);
    }
  }, [localStorage]);

  const fetchTopTracks = async (accessToken: string) => {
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
          />
        )}
        {viewIndex === 1 && (
          <TrackListView
            topTracks={topTracks}
            handleNext={() => setViewIndex(viewIndex + 1)}
            handleBack={() => setViewIndex(viewIndex - 1)}
          />
        )}
      </main>
    </>
  );
}

interface TrackListViewProps {
  topTracks: any[];
  handleNext: () => void;
  handleBack?: () => void;
}

function TrackListView(props: TrackListViewProps) {
  const { topTracks, handleNext, handleBack } = props;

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
          <button className="btn btn-success" onClick={handleNext}>
            Select templates <ArrowRight />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-5 w-full items-center justify-center p-8 gap-4">
        {topTracks.map((track, index) => {
          return <TrackCard key={track.id} track={track} />;
        })}
      </div>
    </div>
  );
}

interface TemplateListViewProps {
  templates: any[];
  handleNext: () => void;
  handleBack?: () => void;
}

function TemplateListView(props: TemplateListViewProps) {
  const { templates, handleNext, handleBack } = props;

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
          return <TemplateCard template={template} />;
        })}
      </div>
    </div>
  );
}
