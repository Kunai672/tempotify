"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import requestUserAuth from "../../../public/utils/spotify/auth/requestUserAuth";
import { useUserContext } from "../../../public/utils/context/UserContext";
import UserProfile from "../../../public/ts/types/UserProfile";

export default function Navbar() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  const userCtx = useUserContext();

  useEffect(() => {
    if (userCtx && userCtx.userProfile) {
      setUserProfile(userCtx.userProfile as UserProfile);
    }
  }, [userCtx]);

  return (
    <div className="navbar bg-base-100 border-b-2 border-primary">
      <div className="flex-1">
        <Link href="/">
          <div className="flex items-center">
            <div className="w-9 rounded-full overflow-hidden mr-2">
              <img src="/images/assets/Tempotify_logo.png" />
            </div>
            <p className="text-xl font-bold">Tempotify</p>
          </div>
        </Link>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 items-center">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          {userProfile && (
            <li className="">
              <Link href="/template">Templates</Link>
            </li>
          )}
          {userProfile ? (
            <>
              {userProfile.images.length > 0 ? (
                <div className="bg-primary px-4 py-2 rounded-btn flex w-max items-center gap-2">
                  <div className="avatar">
                    <div className="w-8 rounded-full">
                      <img src={userProfile.images[0].url} />
                    </div>
                  </div>
                  <p className="text-primary-content">Logged in</p>
                </div>
              ) : (
                <div className="bg-primary px-4 py-2 rounded-btn flex w-max items-center gap-2">
                  <div className="avatar placeholder">
                    <div className="bg-neutral text-neutral-content w-8 rounded-full">
                      <span className="text-xs">
                        {userProfile.display_name[0].toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <p className="text-primary-content">Logged in</p>
                </div>
              )}
            </>
          ) : (
            <button
              onClick={() => requestUserAuth()}
              className="btn btn-primary"
            >
              Connect
            </button>
          )}
        </ul>
      </div>
    </div>
  );
}
