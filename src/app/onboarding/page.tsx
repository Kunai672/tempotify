"use client";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import Link from "next/link";
import { Info, Sparkles } from "lucide-react";
import { Tooltip } from "react-tooltip";
import requestUserAuth from "../../../public/utils/spotify/auth/requestUserAuth";
import SpotifySVG from "@/components/svg/SpotifySVG";
import AmbientGlow from "@/components/slyte/AmbientGlow";
import GlassCard from "@/components/slyte/GlassCard";
import BadgePill from "@/components/slyte/BadgePill";
import PillButton from "@/components/slyte/PillButton";

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] flex flex-col font-sans relative overflow-hidden">
      <Navbar />

      <main className="flex-1 py-16 px-4 relative">
        <AmbientGlow
          color="emerald"
          size="xl"
          className="top-10 left-1/2 -translate-x-1/2 opacity-40"
        />

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center max-w-xl mx-auto mb-12">
            <BadgePill className="mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#1DB954]" />
              Quick Onboarding
            </BadgePill>
            <h1 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Get Started In 3 Easy Steps
            </h1>
            <p className="mt-3 text-white/60 text-sm md:text-base">
              Link your Spotify account securely and pick your template to start generating artwork.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Step 1 */}
            <GlassCard className="p-6 flex flex-col justify-between">
              <div>
                <div className="rounded-xl overflow-hidden mb-5 border border-white/10 bg-black/50 aspect-video flex items-center justify-center">
                  <img
                    src="/images/onboarding/step-1.png"
                    alt="Step 1"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#1DB954]">
                  Step 01
                </span>
                <h3 className="text-lg font-bold text-white mt-1">
                  Connect Spotify
                </h3>
                <p className="text-white/60 text-xs mt-2 leading-relaxed">
                  Tempotify links directly to your Spotify profile via official OAuth. Data is never shared or stored remotely.{" "}
                  <Info
                    className="w-3.5 h-3.5 inline-block text-[#1DB954] cursor-pointer ml-1"
                    data-tooltip-id="step-1-tooltip"
                  />
                  <Tooltip
                    id="step-1-tooltip"
                    style={{ width: "15rem", zIndex: 50, borderRadius: "0.75rem", background: "#161616", border: "1px solid rgba(255,255,255,0.1)" }}
                    clickable={true}
                  >
                    <span className="text-xs">
                      Tempotify never transfers or sells your data. Review our{" "}
                      <Link href="/privacy" className="underline text-emerald-400">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </Tooltip>
                </p>
              </div>
            </GlassCard>

            {/* Step 2 */}
            <GlassCard className="p-6 flex flex-col justify-between">
              <div>
                <div className="rounded-xl overflow-hidden mb-5 border border-white/10 bg-black/50 aspect-video flex items-center justify-center">
                  <img
                    src="/images/onboarding/step-2.png"
                    alt="Step 2"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#1DB954]">
                  Step 02
                </span>
                <h3 className="text-lg font-bold text-white mt-1">
                  Select Aesthetic
                </h3>
                <p className="text-white/60 text-xs mt-2 leading-relaxed">
                  Choose from 5 styles including Onyx Glass, vintage Newspaper, Polaroid film, handwritten Note, or Y2K Pink.
                </p>
              </div>
            </GlassCard>

            {/* Step 3 */}
            <GlassCard className="p-6 flex flex-col justify-between">
              <div>
                <div className="rounded-xl overflow-hidden mb-5 border border-white/10 bg-black/50 aspect-video flex items-center justify-center">
                  <img
                    src="/images/onboarding/step-3.png"
                    alt="Step 3"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#1DB954]">
                  Step 03
                </span>
                <h3 className="text-lg font-bold text-white mt-1">
                  Export & Share
                </h3>
                <p className="text-white/60 text-xs mt-2 leading-relaxed">
                  Choose Top Tracks or Top Artists, tweak the timeframe, and download pixel-perfect JPEGs in 1-click.
                </p>
              </div>
            </GlassCard>
          </div>

          {/* Connect Button CTA */}
          <div className="flex justify-center">
            <PillButton
              variant="primary"
              size="lg"
              glow
              onClick={() => requestUserAuth()}
              icon={<SpotifySVG width={20} height={20} fill="#000" />}
            >
              Connect Spotify Now
            </PillButton>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
