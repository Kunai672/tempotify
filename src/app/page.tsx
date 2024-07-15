"use client";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import Link from "next/link";
import { FlipWords } from "@/components/aceternity/FlipWords";
import { useState } from "react";

export default function Home() {
  const [words, setWords] = useState([
    "beautiful",
    "aesthetic",
    "gorgeous",
    "post-worthy",
  ]);

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen">
        <div className="hero bg-base-200 min-h-screen">
          <div className="hero-content">
            <div className="text-left">
              <div className="flex justify-center items-center px-4 mb-6">
                <div className="text-6xl mx-auto">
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
              <div className="ml-4">
                <Link href="/template">
                  <button className="btn btn-primary font-bold btn-lg">
                    Get Started
                  </button>
                </Link>
              </div>
            </div>

            <div className="mockup-phone border-primary">
              <div className="camera"></div>
              <div className="display">
                <div className="artboard artboard-demo phone-1 pt-4 px-2 bg-white">
                  <img src="/images/templates/newspaper/template-image.jpg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
