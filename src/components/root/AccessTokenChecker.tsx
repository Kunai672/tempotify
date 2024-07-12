"use client";
import React, { Context, ReactNode, useEffect } from "react";
import { useUserContext } from "../../../public/utils/context/UserContext";
import getUserProfile from "../../../public/utils/spotify/api/getUserProfile";
import refreshAccessToken from "../../../public/utils/spotify/auth/refreshAccessToken";

export default function AccessTokenChecker({
  children,
}: {
  children: ReactNode;
}) {
  const userCtx = useUserContext();

  const fetchUserProfileLocal = async () => {
    if (localStorage && userCtx) {
      const accessToken = localStorage.getItem("access_token");

      if (accessToken) {
        const response = await getUserProfile(accessToken);

        if (response) {
          if (response.error && response.error.status === 401) {
            const refreshToken = localStorage.getItem("refresh_token");

            if (refreshToken) {
              const newAccessToken = await refreshAccessToken(refreshToken);

              const newResponse = await getUserProfile(newAccessToken);

              if (newResponse.id) {
                userCtx.setUserProfile(newResponse);
              }
            }
          } else if (response.id) {
            userCtx.setUserProfile(response);
          }
        }
      }
    }
  };

  useEffect(() => {
    if (userCtx && !!!userCtx.userProfile) {
      fetchUserProfileLocal();
    }
  }, [localStorage, userCtx]);

  return <>{children}</>;
}
