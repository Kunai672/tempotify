"use client";
import React, { useEffect, useState } from "react";
import requestUserAuth from "../../../public/utils/spotify/auth/requestUserAuth";
import Link from "next/link";
import getAccessToken from "../../../public/utils/spotify/auth/getAccessToken";
import { useRouter } from "next/navigation";
import useUserProfile from "../../../public/ts/hooks/useUserProfile";
import getUserProfile from "../../../public/utils/spotify/api/getUserProfile";
import { useUserContext } from "../../../public/utils/context/UserContext";
import getData from "../../../public/utils/firebase/db/getData";
import setData from "../../../public/utils/firebase/db/setData";
import UserProfile from "../../../public/ts/types/UserProfile";
import { analytics } from "../../../public/utils/firebase/firebase";
import { logEvent } from "firebase/analytics";

export default function AuthPage() {
  const [loading, setLoading] = useState(true);
  const [authCode, setAuthCode] = useState("");
  const [authState, setAuthState] = useState("");

  const userCtx = useUserContext();
  const router = useRouter();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get("code");
    const state = urlParams.get("state");

    if (code) {
      setAuthCode(code);

      handleTokenRedirect(String(code));
    }

    if (state) {
      setAuthState(state);
    }

    setLoading(false);
  }, []);

  const handleTokenRedirect = async (code: string) => {
    try {
      const accessToken = await getAccessToken(code);

      if (accessToken) {
        const userData = await getUserProfile(accessToken);

        if (userData) {
          const user = userData as UserProfile;

          setData("users", user.id, {
            name: user.display_name,
            country: user.country,
            email: user.email,
            id: user.id,
          });
        }

        if (userData && userCtx) {
          userCtx.setUserProfile(userData);
          // Log analytics event for successful authentication
          const analyticsInstance = await analytics;
          if (analyticsInstance) {
            logEvent(analyticsInstance, "user_authenticated", {
              method: "authorization_code",
            });
          }
        }

        router.push("/template");
      } else {
        console.error("No auth token provided.");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="flex min-h-screen">
      <div className="hero bg-base-200 min-h-screen">
        {loading ? (
          <div className="hero-content flex-col">
            <div className="text-center">
              <span className="loading loading-spinner loading-lg"></span>
            </div>
          </div>
        ) : authCode ? (
          <div className="hero-content flex-col">
            <div className="text-center">
              <h1 className="text-3xl font-bold">Authorization success!</h1>
              <p className="py-6">
                We will be redirecting you in just a moment.
              </p>
            </div>
          </div>
        ) : (
          <div className="hero-content flex-col">
            <div className="text-center">
              <h1 className="text-3xl font-bold">
                Uh-oh! Authorization failed!
              </h1>
              <p className="py-6">
                Please try again{" "}
                <Link
                  className="link link-accent"
                  href="#"
                  onClick={() => requestUserAuth()}
                >
                  here.
                </Link>
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
