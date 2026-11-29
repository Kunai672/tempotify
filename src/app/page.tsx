"use client";
import React from "react";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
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
import ScaledTemplatePreview from "@/components/template/ScaledTemplatePreview";
import SpotifySVG from "@/components/svg/SpotifySVG";
import { ArrowRight, Disc, Download, SlidersHorizontal } from "lucide-react";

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
      desc: "Dark glassmorphic card with emerald accents for your top 10.",
      img: "/images/assets/Tempotify_logo.png",
      badge: "New",
      tags: ["Dark", "Glass"],
    },
    {
      id: "newspaper-1",
      title: "Newspaper",
      desc: "Feature your top artists or tracks on a newspaper-styled template.",
      img: "/images/templates/newspaper/template-image.jpg",
      badge: "Editorial",
      tags: ["News", "Aesthetic"],
    },
    {
      id: "polaroid-1",
      title: "Polaroid",
      desc: "Polaroid wall for your top artists or tracks.",
      img: "/images/templates/photography/template-image.jpg",
      badge: "Photo",
      tags: ["Photography", "Aesthetic"],
    },
    {
      id: "note-1",
      title: "Note",
      desc: "Apple-like note app aesthetic for your top artists or tracks.",
      img: "/images/templates/note/template-image.jpg",
      badge: "Memo",
      tags: ["Note", "Simple"],
    },
    {
      id: "pink-1",
      title: "Hot Pink",
      desc: "Hot pink list for your top artists or tracks.",
      img: "/images/templates/hot-pink/template-image.jpg",
      badge: "Bubbly",
      tags: ["Pink", "Aesthetic"],
    },
    {
      id: "matcha-1",
      title: "Matcha",
      desc: "Zen green tea aesthetic for your top artists or tracks.",
      img: "/images/templates/matcha/template-image.jpg",
      badge: "Zen",
      tags: ["Green", "Aesthetic"],
    },
    {
      id: "hello-kitty-1",
      title: "Hello Kitty",
      desc: "Cute pink bow for your top artists or tracks.",
      img: "/images/templates/hello-kitty/template-image.jpg",
      badge: "Sanrio",
      tags: ["Cute", "Pink"],
    },
    {
      id: "kuromi-1",
      title: "Kuromi",
      desc: "Gothic mischief for your top artists or tracks.",
      img: "/images/templates/kuromi/template-image.jpg",
      badge: "Gothic",
      tags: ["Dark", "Cute"],
    },
    {
      id: "cinnamoroll-1",
      title: "Cinnamoroll",
      desc: "Fluffy cloud aesthetic for your top artists or tracks.",
      img: "/images/templates/cinnamoroll/template-image.jpg",
      badge: "Fluffy",
      tags: ["Soft", "Cute"],
    },
    {
      id: "gta-6-1",
      title: "GTA 6",
      desc: "Neon Vice City chaos for your top artists or tracks.",
      img: "/images/templates/gta-6/template-image.jpg",
      badge: "Vice City",
      tags: ["Neon", "Cyber"],
    },
    {
      id: "gta-5-1",
      title: "GTA 5",
      desc: "Grand Theft Auto city vibes for your top artists or tracks.",
      img: "/images/templates/gta-5/template-image.jpg",
      badge: "Los Santos",
      tags: ["Urban", "Open World"],
    },
    {
      id: "street-1",
      title: "Street",
      desc: "Streetwear graffiti vibes for your top artists or tracks.",
      img: "/images/templates/street/template-image.jpg",
      badge: "Urban",
      tags: ["Streetwear", "Graffiti"],
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Connect Spotify",
      desc: "Sign in with your Spotify account so Tempotify can read your top artists and tracks.",
      icon: <SpotifySVG width={24} height={24} fill="#1DB954" />,
    },
    {
      num: "02",
      title: "Pick a template & range",
      desc: "Choose a template, toggle between Top Artists or Top Tracks, and pick Last Month, Last 6 Months, or Last Year.",
      icon: <SlidersHorizontal className="w-6 h-6 text-[#1DB954]" />,
    },
    {
      num: "03",
      title: "Preview & export JPEG",
      desc: "Check the live preview of your 540×960 card and download it as a JPEG to share.",
      icon: <Download className="w-6 h-6 text-[#1DB954]" />,
    },
  ];

  const highlights = [
    { value: "12", label: "Aesthetic Templates" },
    { value: "Top 10", label: "Artists or Tracks" },
    { value: "3", label: "Spotify Time Ranges" },
    { value: "JPEG", label: "9:16 Image Export" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] flex flex-col font-sans overflow-x-hidden selection:bg-[#1DB954]/30 selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
          <ParticleCanvas particleCount={38} />

          <AmbientGlow
            color="emerald"
            size="xl"
            className="top-[-120px] left-1/2 -translate-x-1/2 opacity-65"
          />

          <div className="max-w-6xl mx-auto px-4 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: -12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <BadgePill className="mb-6">
                Same most played tracks, different aesthetics
              </BadgePill>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.06]"
            >
              Turn your Spotify top 10 into something{" "}
              <span className="bg-gradient-to-r from-white via-[#1DB954] to-emerald-400 bg-clip-text text-transparent">
                worth posting.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg text-white/60 max-w-xl mx-auto leading-relaxed"
            >
              Connect your Spotify account, pick a template, choose your time range, and export your top artists or tracks as a JPEG.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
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
                Connect Spotify
              </PillButton>

              <PillButton
                variant="glass"
                size="lg"
                href="#templates"
                icon={<ArrowRight className="w-4 h-4 text-white/70" />}
                iconPosition="right"
              >
                See Templates
              </PillButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12"
            >
              <HeroShowcase3D />
            </motion.div>
          </div>
        </section>

        {/* 2. CAPABILITIES STRIP */}
        <section className="border-y border-white/[0.08] bg-white/[0.015] backdrop-blur-md py-10 relative z-10">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {highlights.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: idx * 0.06, duration: 0.4 }}
                className="space-y-1"
              >
                <p className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
                  {item.value}
                </p>
                <p className="text-xs md:text-sm text-white/50">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 3. BENTO GRID */}
        <BentoGrid />

        {/* 4. TEMPLATES GALLERY */}
        <section id="templates" className="py-20 relative overflow-hidden">
          <AmbientGlow
            color="emerald"
            size="lg"
            className="top-1/3 right-0 opacity-35"
          />

          <div className="max-w-6xl mx-auto px-4 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs font-mono uppercase tracking-widest text-[#1DB954] mb-3">
                Templates
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
                Pick a template
              </h2>
              <p className="mt-4 text-white/60 text-sm md:text-base">
                More templates than Receiptify — choose the layout that fits your taste.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {templates.map((tpl, idx) => (
                <GlassCard
                  key={tpl.id}
                  tiltOnHover
                  delay={idx * 0.04}
                  className="p-4 cursor-pointer"
                  onClick={handleGetStarted}
                >
                  <div>
                    <div className="relative aspect-[9/16] w-full rounded-xl overflow-hidden mb-4 bg-black/40 border border-white/10 group-hover:border-[#1DB954]/50 transition-colors">
                      <ScaledTemplatePreview
                        templateId={tpl.id}
                        className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <span className="absolute top-2.5 right-2.5 z-10 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-white border border-white/20">
                        {tpl.badge}
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-white group-hover:text-[#1DB954] transition-colors">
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

        {/* 5. 3-STEP WORKFLOW */}
        <section className="py-20 border-t border-white/[0.08] relative bg-white/[0.01]">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-xs font-mono uppercase tracking-widest text-[#1DB954] mb-3">
                How it works
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
                Three steps to export
              </h2>
              <p className="mt-3 text-white/60 text-sm md:text-base">
                Connect your Spotify, pick a template, and save your list as a JPEG.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {steps.map((st, idx) => (
                <GlassCard key={st.num} className="p-8" delay={idx * 0.08}>
                  <div>
                    <span className="font-mono text-3xl font-extrabold text-white/15 block mb-4">
                      {st.num}
                    </span>
                    <div className="mb-4">{st.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-2">{st.title}</h3>
                    <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CTA BANNER */}
        <section className="py-24 relative overflow-hidden">
          <AmbientGlow
            color="emerald"
            size="xl"
            className="bottom-0 left-1/2 -translate-x-1/2 opacity-45"
          />

          <div className="max-w-4xl mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.05] to-white/[0.02] backdrop-blur-2xl p-10 md:p-16 text-center relative overflow-hidden shadow-2xl"
            >
              <BadgePill className="mb-6" icon={<Disc className="w-3.5 h-3.5 text-[#1DB954]" />}>
                Top Artists & Top Tracks
              </BadgePill>

              <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
                Ready to make your list?
              </h2>

              <p className="mt-4 text-white/60 text-sm md:text-base max-w-lg mx-auto">
                Connect your Spotify account and export your first top 10 image.
              </p>

              <div className="mt-8 flex justify-center">
                <PillButton
                  variant="primary"
                  size="lg"
                  glow
                  onClick={handleGetStarted}
                  icon={<SpotifySVG width={20} height={20} fill="#000" />}
                >
                  Get Started
                </PillButton>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
