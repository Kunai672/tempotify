import { getCache, setCache, buildCacheKey } from "../../../utils/cache";

const getUserProfile = async (accessToken: string) => {
  const cacheKey = buildCacheKey("user-profile", accessToken.slice(-20));
  const cached = getCache(cacheKey);
  if (cached) return cached;

  const url = `https://api.spotify.com/v1/me`;

  const response = await fetch(url, {
    headers: {
      Authorization: "Bearer " + accessToken,
    },
  });

  const data = await response.json();

  if (data && data.id) {
    setCache(cacheKey, data);
  }

  return data;
};

export default getUserProfile;
