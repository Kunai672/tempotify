"use client";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import Link from "next/link";
import AmbientGlow from "@/components/slyte/AmbientGlow";
import GlassCard from "@/components/slyte/GlassCard";
import BadgePill from "@/components/slyte/BadgePill";
import { Sparkles, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] flex flex-col font-sans relative overflow-hidden">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-20 px-4 relative">
        <AmbientGlow
          color="emerald"
          size="lg"
          className="top-1/4 left-1/2 -translate-x-1/2 opacity-50"
        />

        <div className="max-w-2xl w-full relative z-10">
          <GlassCard className="p-8 md:p-12 space-y-8">
            <div className="text-center">
              <BadgePill className="mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#1DB954]" />
                Behind The Project
              </BadgePill>
              <h1 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
                About Tempotify
              </h1>
              <p className="mt-4 text-white/70 text-sm md:text-base leading-relaxed">
                Welcome to Tempotify. Built specifically for music enthusiasts who want to transform their Spotify listening history into gorgeous, post-worthy artwork in seconds.
              </p>
            </div>

            <div className="pt-6 border-t border-white/[0.08] space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#1DB954]" />
                The Motivation
              </h2>
              <p className="text-white/60 text-sm leading-relaxed">
                Inspired by the viral cultural wave started by{" "}
                <Link
                  target="_blank"
                  href="https://receiptify.herokuapp.com/"
                  className="text-[#1DB954] underline hover:text-emerald-400"
                >
                  Receiptify by Michelle Liu
                </Link>
                . We loved the concept of physical music receipts and wanted to expand the idea into a full visual studio offering diverse aesthetic languages—from editorial newsprint to vintage instant film, memo pads, and dark cyber-glass receipts.
              </p>
              <p className="text-white/60 text-sm leading-relaxed">
                Tempotify lets you connect your Spotify account, pick a template, choose Top Artists or Top Tracks across Last Month, Last 6 Months, or Last Year, and export your list as a JPEG image to share.
              </p>
            </div>
          </GlassCard>
        </div>
      </main>

      <Footer />
    </div>
  );
}
