"use client";
import React, { useEffect, useState } from "react";
import getTopTracks from "../../../public/utils/spotify/api/getTopTracks";
import SpotifyTimeRange from "../../../public/ts/enums/SpotifyTimeRange";
import Navbar from "@/components/main/Navbar";
import getTopArtists from "../../../public/utils/spotify/api/getTopArtists";
import getTopGenres from "../../../public/utils/spotify/api/getTopGenres";
import TopListView from "@/components/template/TopListView";
import TemplateListView from "@/components/template/TemplateListView";

// TODO: Generate templates using StableDiffusion
// TODO: Add preview button on template

// TODO: Add other metrics to display (Top Artists, Top Genres, etc. from receiptify)
// TODO: Add visualization on stats
// TODO: Add trivia on stats (you listen to obscure artists, you listen to older artists, you like unhappy songs)
// TODO: Apply dynamic fonts and icons
// TODO: 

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
            selectedTemplate={selectedTemplate}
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
