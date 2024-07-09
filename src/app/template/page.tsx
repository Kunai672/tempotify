"use client";
import React, { useEffect, useState } from "react";
import getTopTracks from "../../../public/utils/spotify/api/getTopTracks";
import SpotifyTimeRange from "../../../public/ts/enums/SpotifyTimeRange";

export default function TemplatePage() {
  const [topTracks, setTopTracks] = useState<any[]>([]);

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
    <main className="min-h-screen">
      <div className="text-center mt-10">
        <h1 className="text-5xl font-bold">Your Top 10 Tracks List</h1>
        <p className="py-6">Tracks that you know and love are listed below:</p>
      </div>
      <div className="flex w-full flex-col items-center justify-center p-8">
        {topTracks.map((track, index) => {
          return (
            <div
              key={track.id}
              className={`card lg:card-side bg-secondary shadow-xl mb-4 w-3/5`}
            >
              <figure className="w-1/5">
                <img src={track.imgUrl} alt={`${track.name} - image`} />
              </figure>
              <div className="card-body text-secondary-content">
                <h2 className="card-title">{track.name}</h2>
                <div>
                  <p className="mb-2">
                    <strong>Duration: </strong>
                    {track.duration}
                  </p>
                  <p className="mb-2">
                    <strong>
                      Artist{track.artists.length > 1 ? "s" : ""}:{" "}
                    </strong>
                    {track.artists}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
