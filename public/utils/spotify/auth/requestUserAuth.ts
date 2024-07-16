import base64encode from "./base64encode";
import generateRandomString from "./generateRandomString";
import generateSHA256 from "./generateSHA256";
import SPOTIFYCLIENTID from "../../../../.secrets/SPOTIFYCLIENTID";

const requestUserAuth = async () => {
  const codeVerifier = generateRandomString(64);
  const hashed = await generateSHA256(codeVerifier);
  const codeChallenge = base64encode(hashed);

  const clientId = SPOTIFYCLIENTID;
  const redirectURI = `${location.protocol}//${location.hostname}${
    location.port ? `:${location.port}` : ""
  }/auth`;

  const scope = "user-read-private user-read-email user-top-read";
  const authUrl = new URL("https://accounts.spotify.com/authorize");

  // generated in the previous step
  window.localStorage.setItem("code_verifier", codeVerifier);

  const params = {
    response_type: "code",
    client_id: clientId,
    scope,
    code_challenge_method: "S256",
    code_challenge: codeChallenge,
    redirect_uri: redirectURI,
  };

  authUrl.search = new URLSearchParams(params).toString();
  window.location.href = authUrl.toString();
};

export default requestUserAuth;
