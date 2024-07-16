import SPOTIFYCLIENTID from "../../../../.secrets/SPOTIFYCLIENTID";

const getAccessToken = async (code: string) => {
  const url = "https://accounts.spotify.com/api/token";
  // stored in the previous step
  let codeVerifier = localStorage.getItem("code_verifier");

  const redirectURI = `${location.protocol}//${location.hostname}${
    location.port ? `:${location.port}` : ""
  }/auth`;

  const payload = {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      client_id: SPOTIFYCLIENTID,
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectURI,
      code_verifier: codeVerifier || "",
    }),
  };

  const body = await fetch(url, payload);
  const response = await body.json();

  if (response.access_token && response.refresh_token) {
    localStorage.setItem("access_token", String(response.access_token));
    localStorage.setItem("refresh_token", String(response.refresh_token));
  }

  return response.access_token;
};

export default getAccessToken;
