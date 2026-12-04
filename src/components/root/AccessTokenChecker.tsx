"use client";
import React, { Context, ReactNode, useEffect, useCallback } from "react";
import { useUserContext } from "../../../public/utils/context/UserContext";
import getUserProfile from "../../../public/utils/spotify/api/getUserProfile";
import refreshAccessToken from "../../../public/utils/spotify/auth/refreshAccessToken";
import { analytics } from "../../../public/utils/firebase/firebase";
import { logEvent } from "firebase/analytics";

export default function AccessTokenChecker({
  children,
}: {
  children: ReactNode;
}) {
  const userCtx = useUserContext();

  const fetchUserProfileLocal = useCallback(async () => {
    if (localStorage && userCtx) {
      const accessToken = localStorage.getItem("access_token");
      const refreshToken = localStorage.getItem("refresh_token");

      // If no access token but we have a refresh token, try to recover
      if (!accessToken && refreshToken) {
        const newAccessToken = await refreshAccessToken(refreshToken);
        if (newAccessToken) {
          const response = await getUserProfile(newAccessToken);
          if (response && response.id) {
            userCtx.setUserProfile(response);
            // Log analytics event for auth recovery
            const analyticsInstance = await analytics;
            if (analyticsInstance) {
              logEvent(analyticsInstance, "auth_recovered", {
                method: "refresh_token",
              });
            }
            return;
          }
        }
        return;
      }

      if (accessToken) {
        const response = await getUserProfile(accessToken);

        if (response) {
          if (response.error && response.error.status === 401) {
            if (refreshToken) {
              const newAccessToken = await refreshAccessToken(refreshToken);

              if (newAccessToken) {
                const newResponse = await getUserProfile(newAccessToken);

                if (newResponse.id) {
                  userCtx.setUserProfile(newResponse);
                  // Log analytics event for auth recovery
                  const analyticsInstance = await analytics;
                  if (analyticsInstance) {
                    logEvent(analyticsInstance, "auth_recovered", {
                      method: "refresh_token",
                    });
                  }
                }
              }
            }
          } else if (response.id) {
            userCtx.setUserProfile(response);
          }
        }
      }
    }
  }, [userCtx]);

  useEffect(() => {
    if (userCtx && !userCtx.userProfile) {
      fetchUserProfileLocal();
    }
  }, [fetchUserProfileLocal, userCtx]);

  return <>{children}</>;
}
