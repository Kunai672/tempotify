const getUserProfile = async (accessToken: string) => {
  const url = `https://api.spotify.com/v1/me`;

  const response = await fetch(url, {
    headers: {
      Authorization: "Bearer " + accessToken,
    },
  });

  const data = await response.json();

  return data;
};

export default getUserProfile;
