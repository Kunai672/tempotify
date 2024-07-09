import SpotifyTimeRange from "../../../ts/enums/SpotifyTimeRange";

const getTopTracks = async (
  accessToken: string,
  range: SpotifyTimeRange,
  limit: number,
  offset: number
) => {
  const url = `https://api.spotify.com/v1/me/top/tracks?time_range=${range}&limit=${limit}&offset=${offset}`;

  const response = await fetch(url, {
    headers: {
      Authorization: "Bearer " + accessToken,
    },
  });

  const data = await response.json();

  return data;
};

export default getTopTracks;
