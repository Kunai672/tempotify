"use client";
import React, { useEffect, useState } from "react";
import getTopTracks from "@/public/utils/spotify/api/getTopTracks";
import SpotifyTimeRange from "@/public/ts/enums/SpotifyTimeRange";
import Navbar from "@/components/main/Navbar";
import getTopArtists from "@/public/utils/spotify/api/getTopArtists";
import TopListView from "@/components/template/TopListView";
import TemplateListView from "@/components/template/TemplateListView";
import { useUserContext } from "@/public/utils/context/UserContext";
import * as htmlToImage from "html-to-image";
import downloadJS from "downloadjs";
import Footer from "@/components/main/Footer";
import { Bounce, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { TemplateItem } from "@/components/template/types/TemplateItem";
import { registryToTemplateArray } from "@/components/template/TemplateRegistry";

export default function TemplatePage() {
  const [accessToken, setAccessToken] = useState<string>("");
  const [topTracks, setTopTracks] = useState<any[]>([]);
  const [topArtists, setTopArtists] = useState<any[]>([]);

  const [topList, setTopList] = useState<TemplateItem[]>([]);

  const [selectedMetric, setSelectedMetric] = useState<string>("artists");
  const [selectedTimeRange, setSelectedTimeRange] = useState<SpotifyTimeRange>(
    SpotifyTimeRange.long_term
  );
  const [limit, setLimit] = useState(10);
  const [offset, setOffset] = useState(0);

  const templates = registryToTemplateArray();

  const [viewIndex, setViewIndex] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState<any | null>(null);

  const userCtx = useUserContext();

  useEffect(() => {
    const accessToken = localStorage.getItem("access_token");

    if (accessToken) {
      setAccessToken(accessToken);

      handleTopListViewSelect(
        selectedMetric,
        selectedTimeRange,
        accessToken,
        limit,
        offset
      );
    }
  }, [localStorage]);

  const fetchTopTracks = async (
    accessToken: string,
    timeRange: SpotifyTimeRange,
    limit: number,
    offset: number
  ) => {
    try {
      const data = await getTopTracks(accessToken, timeRange, limit, offset);

      if (data && data.items) {
        const tracks = data.items;
        const trackSmpl = simplifyTrackList(tracks);
        return trackSmpl;
      }
      return [];
    } catch (error) {
      if (error instanceof Error && (error.message.includes("expired") || error.message.includes("401"))) {
        localStorage.removeItem("access_token");
        window.location.href = "/auth";
      }
      console.error("Error fetching top tracks:", error);
      return [];
    }
  };

  const simplifyTrackList = (trackList: any[]): TemplateItem[] => {
    if (trackList.length > 0) {
      return trackList.map((track) => {
        const imgUrl =
          track.album.images.length > 0 ? track.album.images[0].url : "";

        return {
          id: track.id,
          name: track.name,
          imageUrl: imgUrl,
          type: "track" as const,
          duration: millisToMinutesAndSeconds(track.duration_ms),
          artists: Array.from(track.artists || []).map((artist: any) => {
            return artist.name;
          }),
        };
      });
    }

    return [];
  };

  const fetchTopArtists = async (
    accessToken: string,
    timeRange: SpotifyTimeRange,
    limit: number,
    offset: number
  ) => {
    try {
      const data = await getTopArtists(accessToken, timeRange, limit, offset);

      if (data && data.items) {
        const artists = data.items;
        const artistSmpl = simplifyArtists(artists);
        return artistSmpl;
      }
      return [];
    } catch (error) {
      if (error instanceof Error && (error.message.includes("expired") || error.message.includes("401"))) {
        localStorage.removeItem("access_token");
        window.location.href = "/auth";
      }
      console.error("Error fetching top artists:", error);
      return [];
    }
  };

  const simplifyArtists = (artists: any[]): TemplateItem[] => {
    if (!artists || artists.length === 0) {
      return [];
    }

    const artistSmpl = artists.map((artist) => {
      const imgUrl = artist.images.length > 0 ? artist.images[0].url : "";
      const genres = Array.from(artist.genres || []) as string[];

      return {
        id: artist.id,
        name: artist.name,
        imageUrl: imgUrl,
        type: "artist" as const,
        popularity: artist.popularity,
        genres: genres
          .map((genre: string) => capitalizeGenre(genre))
          .slice(0, 3),
      };
    });

    return artistSmpl;
  };

  const capitalizeGenre = (genre: string) => {
    const splitSpaces = genre.split(" ");

    const splitAmper = splitSpaces.map((str) => str.split("&"));

    const splitAll = [] as string[];

    splitAmper.forEach((arr) => {
      const upperArr = arr.map((str) => str[0].toUpperCase() + str.slice(1));

      if (upperArr.length > 0) {
        splitAll.push(upperArr.join("&"));
      } else {
        splitAll.push(upperArr[0]);
      }
    });

    return splitAll.join(" ");
  };

  const millisToMinutesAndSeconds = (millis: number) => {
    var minutes = Math.floor(millis / 60000);
    var seconds = Number(((millis % 60000) / 1000).toFixed(0));
    return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
  };

  const handleTopListViewSelect = async (
    metric: string,
    timeRange: SpotifyTimeRange,
    accessToken: string,
    limit: number,
    offset: number
  ) => {
    setSelectedMetric(metric);
    setSelectedTimeRange(timeRange);

    if (metric === "artists") {
      const data = await fetchTopArtists(accessToken, timeRange, limit, offset);

      setTopList(data);
    } else if (metric === "tracks") {
      const data = await fetchTopTracks(accessToken, timeRange, limit, offset);

      setTopList(data);
    }
  };

  const exportToJpeg = (id: string, title: string) => {
    const node = document.getElementById(id);

    if (node) {
      htmlToImage
        .toJpeg(node)
        .then(function (dataUrl) {
          downloadJS(dataUrl, `${title}.jpeg`);
          toast.success("Your image was saved successfully!", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: true,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });
          toast.info(
            <div>
              Did you enjoy Tempotify? Let me know via X!{" "}
              <a href="https://x.com/philneildev" className="underline">
                @philneildev
              </a>{" "}
              :D
            </div>,
            {
              position: "top-right",
              autoClose: 7000,
              hideProgressBar: true,
              closeOnClick: false,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "colored",
              transition: Bounce,
            }
          );
        })
        .catch((err) => console.error("Error occurred while exporting"));
    }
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
                setViewIndex(1); // Go directly to preview
              }
            }}
            selectedTemplate={selectedTemplate}
          />
        )}
        {viewIndex === 1 && (
          <TopListView
            userData={
              userCtx && userCtx.userProfile ? userCtx.userProfile : null
            }
            selectedTemplate={selectedTemplate}
            topList={topList}
            limit={limit}
            handleBack={() => setViewIndex(viewIndex - 1)}
            onSelectMetric={(metric: string) =>
              handleTopListViewSelect(
                metric,
                selectedTimeRange,
                accessToken,
                limit,
                offset
              )
            }
            selectedMetric={selectedMetric}
            onSelectTimeRange={(timeRange: string) => {
              handleTopListViewSelect(
                selectedMetric,
                timeRange as SpotifyTimeRange,
                accessToken,
                limit,
                offset
              );
            }}
            selectedTimeRange={selectedTimeRange}
            handleExportImg={exportToJpeg}
          />
        )}
        <ToastContainer />
      </main>
      <Footer />
    </>
  );
}