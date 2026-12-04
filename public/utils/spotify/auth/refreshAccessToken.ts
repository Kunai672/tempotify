import SPOTIFYCLIENTID from "../../../../.secrets/SPOTIFYCLIENTID";

const refreshAccessToken = async (refreshToken: string): Promise<string | null> => {
  const url = "https://accounts.spotify.com/api/token";

  const payload = {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: SPOTIFYCLIENTID,
    }),
  };
  const body = await fetch(url, payload);
  const response = await body.json();

  if (response.error) {
    // Clear stale tokens on refresh failure
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    return null;
  }

  if (response.access_token) {
    localStorage.setItem("access_token", String(response.access_token));
    // Only update refresh_token if Spotify returns a new one; otherwise retain the existing one
    if (response.refresh_token) {
      localStorage.setItem("refresh_token", String(response.refresh_token));
    }
    return response.access_token;
  }

  return null;
};

export default refreshAccessToken;
