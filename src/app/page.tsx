"use client";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import Link from "next/link";
import { FlipWords } from "@/components/aceternity/FlipWords";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUserContext } from "../../public/utils/context/UserContext";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const templates = [
  {
    id: "newspaper-1",
    title: "Newspaper",
    desc: "Feature your top artists or tracks on a newspaper-styled template.",
    img: "/images/templates/newspaper/template-image.jpg",
    tags: ["News", "Aesthetic"],
  },
  {
    id: "polaroid-1",
    title: "Polaroid",
    desc: "Polaroid wall for your top artists or tracks.",
    img: "/images/templates/photography/template-image.jpg",
    tags: ["Photography", "Aesthetic"],
  },
  {
    id: "note-1",
    title: "Note",
    desc: "Apple-like note app aesthetic for your top artists or tracks.",
    img: "/images/templates/note/template-image.jpg",
    tags: ["Note", "Aesthetic", "Simple"],
  },
  {
    id: "pink-1",
    title: "Hot Pink",
    desc: "Hot pink list for your top artists or tracks.",
    img: "/images/templates/hot-pink/template-image.jpg",
    tags: ["Pink", "Aesthetic", "Bubbly"],
  },
];

const steps = [
  {
    num: "01",
    title: "Connect Spotify",
    desc: "Link your Spotify account so Tempotify can read your top tracks and artists.",
  },
  {
    num: "02",
    title: "Pick a Template",
    desc: "Choose from Newspaper, Polaroid, Note, or Hot Pink — each with its own aesthetic.",
  },
  {
    num: "03",
    title: "Export & Share",
    desc: "Preview your list, tweak the time range, and download it as a JPEG to post.",
  },
];

const features = [
  {
    title: "Four Templates",
    desc: "Newspaper, Polaroid, Note, and Hot Pink — each built for a different mood.",
  },
  {
    title: "Your Actual Data",
    desc: "Lists are generated from your real Spotify listening history, not placeholder content.",
  },
  {
    title: "Any Time Range",
    desc: "Filter by Last Month, Last 6 Months, or Last Year to match the moment.",
  },
  {
    title: "One-Click Export",
    desc: "Download your list as a JPEG and post it straight to your stories or feed.",
  },
];

export default function Home() {
  const words = ["beautiful", "pretty", "aesthetic", "gorgeous", "catchy"];

  const router = useRouter();
  const userCtx = useUserContext();

  return (
    <>
      <Navbar />
      <main className="flex flex-col">
        <section className="hero bg-base-200 md:min-h-screen">
          <div className="hero-content flex-col md:flex-row py-10">
            <div className="text-center mt-[35%] mb-16 md:my-0 md:text-left grow w-full">
              <div className="flex justify-center items-center px-4 mb-6">
                <div className="text-4xl lg:text-6xl mx-auto">
                  Create
                  <FlipWords
                    duration={2000}
                    words={words}
                    className="text-primary font-bold"
                  />{" "}
                  <br />
                  Spotify lists in 30 seconds.
                </div>
              </div>
              <div className="ml-4 flex justify-center md:justify-start">
                <button
                  className="btn btn-primary font-bold btn-lg"
                  onClick={() => {
                    if (
                      userCtx &&
                      userCtx.userProfile &&
                      userCtx.userProfile.id
                    ) {
                      router.push("/template");
                    } else {
                      router.push("/onboarding");
                    }
                  }}
                >
                  Get Started
                </button>
              </div>
            </div>

            <div className="w-full flex justify-center">
              <div className="mockup-phone border-primary h-auto min-w-60 w-1/2 md:w-4/5 md:max-w-72 lg:max-w-80">
                <div className="camera"></div>
                <div className="display">
                  <div className="pt-5 px-3 bg-white">
                    <img src="/images/templates/newspaper/template-image.jpg" alt="Newspaper template preview" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-base-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold mb-4">How Tempotify Works</h2>
              <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
                Connect your Spotify, pick a template, and export your list as a
                shareable image.
              </p>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {steps.map((step) => (
                <motion.div
                  key={step.num}
                  variants={item}
                  className="card card-compact bg-base-content text-base-content p-8 text-center hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="text-primary font-bold text-2xl mb-4">
                    {step.num}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-base-content/70">{step.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-base-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold mb-4">Templates</h2>
              <p className="text-lg text-base-content/70">
                Pick the aesthetic that fits your taste.
              </p>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {templates.map((template) => (
                <div
                  key={template.id}
                  className="group relative"
                >
                  <div className="card card-compact bg-base-content text-base-content overflow-hidden hover:scale-[1.03] transition-transform duration-300">
                    <figure className="w-full h-48 overflow-hidden">
                      <img
                        src={template.img}
                        alt={template.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </figure>
                    <div className="card-body p-4">
                      <h3 className="card-title font-bold">{template.title}</h3>
                      <p className="text-sm text-base-content/70 mb-3">
                        {template.desc}
                      </p>
                      <div className="flex gap-2">
                        {template.tags.map((tag) => (
                          <span
                            key={tag}
                            className="badge badge-outline text-xs px-2 py-1"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-base-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div>
                <h2 className="text-4xl font-bold mb-6">
                  Built for Spotify enthusiasts
                </h2>
                <ul className="space-y-4">
                  {features.map((feature) => (
                    <li key={feature.title} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary text-black flex-shrink-0 shrink-0 text-center font-bold leading-6">
                        •
                      </div>
                      <div>
                        <h3 className="font-bold text-base mb-1">{feature.title}</h3>
                        <p className="text-base-content/70 text-sm">
                          {feature.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="hidden md:block">
                <div className="mockup-phone border-primary h-auto w-full max-w-72 mx-auto">
                  <div className="camera"></div>
                  <div className="display">
                    <div className="pt-5 px-3 bg-white">
                      <img src="/images/templates/hot-pink/template-image.jpg" alt="Hot Pink template preview" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-base-200">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="bg-primary rounded-2xl p-10 md:p-16 text-base-content"
            >
              <h2 className="text-3xl font-bold mb-4">
                Ready to make your list?
              </h2>
              <p className="text-lg mb-8 max-w-lg mx-auto opacity-90">
                Connect your Spotify account and create your first aesthetic
                playlist image in under a minute.
              </p>
              <button
                className="btn btn-primary font-bold btn-lg"
                onClick={() => {
                  if (
                    userCtx &&
                    userCtx.userProfile &&
                    userCtx.userProfile.id
                  ) {
                    router.push("/template");
                  } else {
                    router.push("/onboarding");
                  }
                }}
              >
                Get Started
              </button>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
