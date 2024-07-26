"use client";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen">
        <div className="hero bg-base-200 min-h-screen">
          <div className="hero-content">
            <div className="text-left">
              <div className="flex flex-col items-center w-4/5 mx-auto mb-6">
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h1 className="text-4xl font-bold mb-4 text-center">
                    About Tempotify
                  </h1>
                  <p className="text-lg">
                    Welcome to Tempotify, made for Spotify enthusiasts! This app
                    was made to easily create post-worthy top 10 lists for your
                    favorite Spotify tracks or artists.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-center">
                    Motivation
                  </h2>
                  <p>
                    One day, I came across one of my IG mutuals posting their
                    top 10 track lists for the month using{" "}
                    <Link
                      target="_blank"
                      href="https://receiptify.herokuapp.com/"
                    >
                      <span className="link">Receiptify by Michelle Liu.</span>
                    </Link>
                  </p>
                  <p>
                    {`I've checked it out and saw that it has two templates to
                    choose from. I really love the design and idea behind it and
                    wanted to extend upon it by adding new templates which gave
                    birth to the idea for Tempotify.`}
                  </p>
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
