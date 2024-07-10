"use client";
import React, { Context, ReactNode, useEffect } from "react";
import { useUserContext } from "../../../public/utils/context/UserContext";
import getUserProfile from "../../../public/utils/spotify/api/getUserProfile";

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
        const userData = await getUserProfile(accessToken);

        userCtx.setUserProfile(userData);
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
