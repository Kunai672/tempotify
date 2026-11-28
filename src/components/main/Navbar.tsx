"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import requestUserAuth from "../../../public/utils/spotify/auth/requestUserAuth";
import { useUserContext } from "../../../public/utils/context/UserContext";
import UserProfile from "../../../public/ts/types/UserProfile";
import SpotifySVG from "../svg/SpotifySVG";

export default function Navbar() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const userCtx = useUserContext();

  useEffect(() => {
    if (userCtx && userCtx.userProfile) {
      setUserProfile(userCtx.userProfile as UserProfile);
    }
  }, [userCtx]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#0a0a0a]/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Brand Logo & Title */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10 p-0.5 group-hover:border-[#1DB954]/50 transition-colors">
            <img
              src="/images/assets/Tempotify_logo.png"
              alt="Tempotify Logo"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-emerald-400 transition-colors">
            Tempotify
          </span>
        </Link>

        {/* Navigation Links & Action */}
        <nav className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/"
            className="text-xs sm:text-sm font-medium text-white/70 hover:text-white transition-colors"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-xs sm:text-sm font-medium text-white/70 hover:text-white transition-colors"
          >
            About
          </Link>
          {userProfile && (
            <Link
              href="/template"
              className="text-xs sm:text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              Studio
            </Link>
          )}

          {userProfile ? (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-md">
              {userProfile.images && userProfile.images.length > 0 ? (
                <img
                  src={userProfile.images[0].url}
                  alt={userProfile.display_name}
                  className="w-6 h-6 rounded-full object-cover"
                />
              ) : (
                <div className="w-6 h-6 rounded-full bg-[#1DB954] text-black font-bold flex items-center justify-center text-xs">
                  {userProfile.display_name?.[0]?.toUpperCase() || "U"}
                </div>
              )}
              <span className="text-xs font-medium text-white truncate max-w-[100px]">
                {userProfile.display_name}
              </span>
            </div>
          ) : (
            <button
              onClick={() => requestUserAuth()}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1DB954] text-black font-semibold text-xs tracking-tight hover:bg-[#1ed760] hover:shadow-[0_0_20px_rgba(29,185,84,0.4)] transition-all duration-200 active:scale-95"
            >
              <SpotifySVG width={16} height={16} />
              <span>Connect</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
