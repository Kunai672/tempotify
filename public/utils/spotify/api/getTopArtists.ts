import SpotifyTimeRange from "../../../ts/enums/SpotifyTimeRange";

const getTopArtists = async (
  accessToken: string,
  range: SpotifyTimeRange,
  limit: number,
  offset: number
) => {
  const url = `https://api.spotify.com/v1/me/top/artists?time_range=${range}&limit=${limit}&offset=${offset}`;

  const response = await fetch(url, {
    headers: {
      Authorization: "Bearer " + accessToken,
    },
  });

  const data = await response.json();

  return data;
};

export default getTopArtists;
