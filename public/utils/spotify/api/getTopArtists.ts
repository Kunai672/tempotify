import SpotifyTimeRange from "../../../ts/enums/SpotifyTimeRange";
import { getCache, setCache, buildCacheKey } from "../../../utils/cache";

const getTopArtists = async (
  accessToken: string,
  range: SpotifyTimeRange,
  limit: number,
  offset: number
) => {
  const cacheKey = buildCacheKey("top-artists", accessToken.slice(-20), range, limit, offset);
  const cached = getCache(cacheKey);
  if (cached) return cached;

  const url = `https://api.spotify.com/v1/me/top/artists?time_range=${range}&limit=${limit}&offset=${offset}`;

  const response = await fetch(url, {
    headers: {
      Authorization: "Bearer " + accessToken,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("Spotify API error:", data);
    throw new Error(data.error?.message || `HTTP ${response.status}`);
  }

  if (data && data.items) {
    setCache(cacheKey, data);
  }

  return data;
};

export default getTopArtists;
