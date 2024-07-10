import { useEffect, useState } from "react";
import getUserProfile from "../../utils/spotify/api/getUserProfile";

const useUserProfile = (accessToken: string) => {
  const [userProfile, setUserProfile] = useState<any | null>(null);

  const fetchUserProfile = async (accessToken: string) => {
    const userData = await getUserProfile(accessToken);

    if (userData) {
      setUserProfile(userData);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchUserProfile(accessToken);
    }
  }, [accessToken]);

  return userProfile;
};

export default useUserProfile;
