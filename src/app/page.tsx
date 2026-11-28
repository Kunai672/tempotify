"use client";
import React from "react";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUserContext } from "../../public/utils/context/UserContext";
import { motion } from "framer-motion";
import ParticleCanvas from "@/components/slyte/ParticleCanvas";
import AmbientGlow from "@/components/slyte/AmbientGlow";
import BadgePill from "@/components/slyte/BadgePill";
import PillButton from "@/components/slyte/PillButton";
import GlassCard from "@/components/slyte/GlassCard";
import HeroShowcase3D from "@/components/slyte/HeroShowcase3D";
import BentoGrid from "@/components/slyte/BentoGrid";
import SpotifySVG from "@/components/svg/SpotifySVG";
import { ArrowRight, Sparkles, Disc, Shield, Download, Music2 } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const userCtx = useUserContext();

  const handleGetStarted = () => {
    if (userCtx && userCtx.userProfile && userCtx.userProfile.id) {
      router.push("/template");
    } else {
      router.push("/onboarding");
    }
  };

  const templates = [
    {
      id: "onyx-1",
      title: "Onyx Glass",
      desc: "Futuristic dark glassmorphic receipt with electric emerald soundbars.",
      img: "/images/assets/Tempotify_logo.png",
      badge: "Flagship",
      tags: ["Cyber", "Glass", "Modern"],
    },
    {
      id: "newspaper-1",
      title: "Newspaper",
      desc: "Classic editorial newsprint layout with vintage typography headlines.",
      img: "/images/templates/newspaper/template-image.jpg",
      badge: "Editorial",
      tags: ["News", "Aesthetic"],
    },
    {
      id: "polaroid-1",
      title: "Polaroid",
      desc: "Retro instant film roll stack for your favorite artists and songs.",
      img: "/images/templates/photography/template-image.jpg",
      badge: "Analog",
      tags: ["Photography", "Film"],
    },
    {
      id: "note-1",
      title: "Note",
      desc: "Apple-like lined notepad memo with handwritten yellow paper texture.",
      img: "/images/templates/note/template-image.jpg",
      badge: "Tactile",
      tags: ["Note", "Simple"],
    },
    {
      id: "pink-1",
      title: "Hot Pink",
      desc: "Bubbly Y2K aesthetic with punchy hot pink strokes and cream paper.",
      img: "/images/templates/hot-pink/template-image.jpg",
      badge: "Y2K",
      tags: ["Pink", "Bubbly"],
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Authenticate Spotify",
      desc: "Securely link your Spotify account in one click. All data remains in your browser.",
      icon: <SpotifySVG width={24} height={24} fill="#1DB954" />,
    },
    {
      num: "02",
      title: "Select Your Aesthetic",
      desc: "Choose between Onyx Glass, Newspaper, Polaroid, Note, or Hot Pink.",
      icon: <Disc className="w-6 h-6 text-[#1DB954]" />,
    },
    {
      num: "03",
      title: "Export & Post",
      desc: "Download lossless, crisp JPEG images ready for Instagram Stories and feeds.",
      icon: <Download className="w-6 h-6 text-[#1DB954]" />,
    },
  ];

  const stats = [
    { number: "100k+", label: "Cards Rendered" },
    { number: "5", label: "Unique Design Languages" },
    { number: "0%", label: "Data Stored (100% Private)" },
    { number: "< 30s", label: "Time to Post" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] flex flex-col font-sans overflow-x-hidden selection:bg-[#1DB954]/30 selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/* ============================================================== */}
        {/* 1. HERO SECTION (Slyte 3D Perspective + Particle Canvas)       */}
        {/* ============================================================== */}
        <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
          {/* Canvas particles */}
          <ParticleCanvas particleCount={40} />

          {/* Ambient Diffuse Background Glows */}
          <AmbientGlow
            color="emerald"
            size="xl"
            className="top-[-100px] left-1/2 -translate-x-1/2 opacity-70"
          />

          <div className="max-w-6xl mx-auto px-4 relative z-10 text-center">
            {/* Top Badge Pill */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <BadgePill className="mb-6 cursor-pointer" icon={<Sparkles className="w-3.5 h-3.5 text-[#1DB954]" />}>
                Your Spotify Listening Aesthetic Built In Seconds
              </BadgePill>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.08]"
            >
              Your music taste, elevated to{" "}
              <span className="bg-gradient-to-r from-white via-[#1DB954] to-emerald-400 bg-clip-text text-transparent">
                pure art.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed"
            >
              Turn your heavy rotation into bespoke social media artwork. Multiple aesthetic templates, flexible time ranges, and instant high-res JPEG export.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4"
            >
              <PillButton
                variant="primary"
                size="lg"
                glow
                onClick={handleGetStarted}
                icon={<SpotifySVG width={18} height={18} fill="#000" />}
                iconPosition="left"
              >
                Connect Spotify Free
              </PillButton>

              <PillButton
                variant="glass"
                size="lg"
                href="#templates"
                icon={<ArrowRight className="w-4 h-4 text-white/60" />}
                iconPosition="right"
              >
                Browse Aesthetics
              </PillButton>
            </motion.div>

            {/* 3D Perspective Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-12"
            >
              <HeroShowcase3D />
            </motion.div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 2. STATS TICKER BAR (Slyte Numbers Section)                    */}
        {/* ============================================================== */}
        <section className="border-y border-white/[0.08] bg-white/[0.015] backdrop-blur-md py-10 relative z-10">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((st, idx) => (
              <div key={idx} className="space-y-1">
                <p className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
                  {st.number}
                </p>
                <p className="text-xs md:text-sm text-white/50">{st.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================== */}
        {/* 3. BENTO GRID (Slyte Feature Showcase)                         */}
        {/* ============================================================== */}
        <BentoGrid />

        {/* ============================================================== */}
        {/* 4. TEMPLATE GALLERY SHOWCASE ("Exhibition Gallery")            */}
        {/* ============================================================== */}
        <section id="templates" className="py-20 relative overflow-hidden">
          <AmbientGlow
            color="emerald"
            size="lg"
            className="top-1/3 right-0 opacity-40"
          />

          <div className="max-w-6xl mx-auto px-4 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <BadgePill className="mb-4">
                <Disc className="w-3.5 h-3.5 text-[#1DB954]" />
                Curated Aesthetics
              </BadgePill>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
                Choose Your Vibe
              </h2>
              <p className="mt-4 text-white/60 text-sm md:text-base">
                Whether you prefer raw tactile paper or obsidian cyber-glass, each template is calibrated for social shareability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {templates.map((tpl) => (
                <GlassCard
                  key={tpl.id}
                  tiltOnHover
                  className="p-4 flex flex-col justify-between cursor-pointer"
                  onClick={handleGetStarted}
                >
                  <div>
                    <div className="relative aspect-square w-full rounded-xl overflow-hidden mb-4 bg-black/40 border border-white/10 group-hover:border-[#1DB954]/50 transition-colors">
                      <img
                        src={tpl.img}
                        alt={tpl.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2.5 right-2.5 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/20">
                        {tpl.badge}
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-white group-hover:text-emerald-400 transition-colors">
                      {tpl.title}
                    </h3>
                    <p className="text-xs text-white/60 mt-1 line-clamp-2">
                      {tpl.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-white/50">
                    <span className="font-mono">{tpl.tags.join(" • ")}</span>
                    <span className="text-[#1DB954] font-medium group-hover:translate-x-0.5 transition-transform">
                      Use →
                    </span>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 5. 3-STEP WORKFLOW                                             */}
        {/* ============================================================== */}
        <section className="py-20 border-t border-white/[0.08] relative bg-white/[0.01]">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-mono uppercase tracking-widest text-[#1DB954]">
                Streamlined Flow
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-2">
                Three Simple Steps
              </h2>
              <p className="mt-3 text-white/60 text-sm md:text-base">
                From connection to Instagram story in under thirty seconds.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((st) => (
                <GlassCard key={st.num} className="p-8 relative">
                  <span className="font-mono text-3xl font-extrabold text-white/15 block mb-4">
                    {st.num}
                  </span>
                  <div className="mb-4">{st.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{st.title}</h3>
                  <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                    {st.desc}
                  </p>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 6. CALL TO ACTION BANNER                                       */}
        {/* ============================================================== */}
        <section className="py-24 relative overflow-hidden">
          <AmbientGlow
            color="emerald"
            size="xl"
            className="bottom-0 left-1/2 -translate-x-1/2 opacity-50"
          />

          <div className="max-w-4xl mx-auto px-4 relative z-10">
            <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
              <BadgePill className="mb-6">
                <Music2 className="w-3.5 h-3.5 text-[#1DB954]" />
                Zero Setup • Instant Export
              </BadgePill>

              <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
                Ready to showcase your soundtrack?
              </h2>

              <p className="mt-4 text-white/60 text-sm md:text-base max-w-lg mx-auto">
                Connect your Spotify account now and render your personalized playlist art in seconds.
              </p>

              <div className="mt-8 flex justify-center">
                <PillButton
                  variant="primary"
                  size="lg"
                  glow
                  onClick={handleGetStarted}
                  icon={<SpotifySVG width={20} height={20} fill="#000" />}
                >
                  Get Started Free
                </PillButton>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
