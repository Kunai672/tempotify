"use client";
import React, { useEffect, useState } from "react";
import getTopTracks from "../../../public/utils/spotify/api/getTopTracks";
import SpotifyTimeRange from "../../../public/ts/enums/SpotifyTimeRange";
import Navbar from "@/components/main/Navbar";
import getTopArtists from "../../../public/utils/spotify/api/getTopArtists";
import getTopGenres from "../../../public/utils/spotify/api/getTopGenres";
import TopListView from "@/components/template/TopListView";
import TemplateListView from "@/components/template/TemplateListView";
import { useUserContext } from "../../../public/utils/context/UserContext";
import * as htmlToImage from "html-to-image";
import downloadJS from "downloadjs";
import Footer from "@/components/main/Footer";
import { Bounce, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function TemplatePage() {
  const [accessToken, setAccessToken] = useState<string>("");
  const [topTracks, setTopTracks] = useState<any[]>([]);
  const [topArtists, setTopArtists] = useState<any[]>([]);

  const [topList, setTopList] = useState<any[]>([]);

  const [selectedMetric, setSelectedMetric] = useState<string>("artists");
  const [selectedTimeRange, setSelectedTimeRange] = useState<SpotifyTimeRange>(
    SpotifyTimeRange.long_term
  );
  const [limit, setLimit] = useState(10);
  const [offset, setOffset] = useState(0);

  const [templates, setTemplates] = useState<any[]>([
    {
      title: "Onyx Glass",
      desc: "Futuristic dark glassmorphic receipt with electric emerald soundbars.",
      img: {
        src: "/images/assets/Tempotify_logo.png",
        alt: "Onyx Glass background",
      },
      tags: ["Cyber", "Glass", "Flagship"],
      id: "onyx-1",
    },
    {
      title: "Newspaper",
      desc: "Feature your top artists or tracks on a newspaper-styled template.",
      img: {
        src: "/images/templates/newspaper/template-image.jpg",
        alt: "Newspaper background",
      },
      tags: ["News", "Aesthetic"],
      id: "newspaper-1",
    },
    {
      title: "Polaroid",
      desc: "Polaroid wall for your top artists or tracks.",
      img: {
        src: "/images/templates/photography/template-image.jpg",
        alt: "Polaroid background",
      },
      tags: ["Photography", "Aesthetic"],
      id: "polaroid-1",
    },
    {
      title: "Note",
      desc: "Apple-like note app aesthetic for your top artists or tracks.",
      img: {
        src: "/images/templates/note/template-image.jpg",
        alt: "Note background",
      },
      tags: ["Note", "Aesthetic", "Simple"],
      id: "note-1",
    },
    {
      title: "Hot Pink",
      desc: "Hot pink list for your top artists or tracks",
      img: {
        src: "/images/templates/hot-pink/template-image.jpg",
        alt: "Hot Pink background",
      },
      tags: ["Pink", "Aesthetic", "Bubbly"],
      id: "pink-1",
    },
  ]);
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
    const data = await getTopTracks(accessToken, timeRange, limit, offset);

    if (data) {
      const tracks = data.items;

      const trackSmpl = simplifyTrackList(tracks);

      return trackSmpl;
    } else {
      return [];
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
          artists: Array.from(track.artists || []).map((artist: any) => {
            return artist.name;
          }),
          imgUrl: imgUrl,
          id: track.id,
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
    const data = await getTopArtists(accessToken, timeRange, limit, offset);

    if (data) {
      const artists = data.items;

      const artistSmpl = simplifyArtists(artists);

      return artistSmpl;
    } else {
      return [];
    }
  };

  const simplifyArtists = (artists: any[]) => {
    if (artists.length > 0) {
      const artistSmpl = artists.map((artist) => {
        const imgUrl = artist.images.length > 0 ? artist.images[0].url : "";
        const genres = Array.from(artist.genres || []) as string[];

        return {
          name: artist.name,
          popularity: artist.popularity,
          imgUrl: imgUrl,
          id: artist.id,
          genres: genres
            .map((genre: string) => capitalizeGenre(genre))
            .slice(0, 3),
        };
      });

      return artistSmpl;
    }

    return [];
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
            topList={topList.map((data, index) => {
              return data;
              // return {
              //   name: "Artist " + (index + 1),
              //   popularity: 100,
              //   imgUrl: "",
              //   id: "test" + index,
              //   genres: ["genre 1", "genre 2"],
              // };
            })}
            limit={limit}
            // handleNext={() => setViewIndex(viewIndex + 1)}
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
