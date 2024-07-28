"use client";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import Link from "next/link";
import { Info } from "lucide-react";
import { Tooltip } from "react-tooltip";
import requestUserAuth from "../../../public/utils/spotify/auth/requestUserAuth";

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
                  <h1 className="text-4xl font-bold mb-4 text-center text-primary">
                    Get Started with Tempotify
                  </h1>
                  <p className="text-lg text-center">
                    Here's how to use Tempotify in 3 easy steps!
                  </p>
                </div>
                <div className="w-full grid grid-cols-1 md:grid-cols-2 md:gap-2 lg:grid-cols-3 lg:gap-4 mb-8 text-left">
                  <div className="card card-compact bg-neutral w-full shadow-xl border border-neutral">
                    <figure className="border-b border-b-primary p-4 bg-black">
                      <img src="/images/onboarding/step-1.png" alt="Shoes" />
                    </figure>
                    <div className="card-body text-center w-full justify-between">
                      <h2 className="card-title text-primary mb-4 w-full block grow min-h-[84px]">
                        Step 1: <br /> Connect your Spotify Account
                      </h2>
                      <p className="mb-8 h-max">
                        For Tempotify to work its magic, it needs to connect to
                        your Spotify Account.{" "}
                        <Info
                          style={{
                            width: "0.75rem",
                            height: "0.75rem",
                            display: "inline-block",
                          }}
                          data-tooltip-id="step-1-tooltip"
                        />
                        <Tooltip
                          id="step-1-tooltip"
                          style={{ width: "15rem", zIndex: "10" }}
                          clickable={true}
                        >
                          <span>
                            Tempotify will never give your data to anyone else.
                            See{" "}
                            <Link href="/privacy" className="link link-primary">
                              Privacy Policy
                            </Link>
                          </span>
                        </Tooltip>
                      </p>
                    </div>
                  </div>
                  <div className="card card-compact bg-neutral w-full shadow-xl border border-neutral">
                    <figure className="border-b border-b-primary p-4 bg-black">
                      <img src="/images/onboarding/step-2.png" alt="Shoes" />
                    </figure>
                    <div className="card-body text-center w-full justify-between">
                      <h2 className="card-title text-primary mb-4 w-full block grow min-h-[84px]">
                        <span>
                          Step 2: <br /> Select your Tempotify Template
                        </span>
                      </h2>
                      <p className="mb-8 h-max">
                        The next step is to pick from the preset templates for
                        your Spotify List.
                      </p>
                    </div>
                  </div>
                  <div className="card card-compact bg-neutral w-full shadow-xl border border-neutral">
                    <figure className="border-b border-b-primary p-4 bg-black">
                      <img src="/images/onboarding/step-3.png" alt="Shoes" />
                    </figure>
                    <div className="card-body text-center w-full justify-between">
                      <h2 className="card-title text-primary mb-4 w-full block grow min-h-[84px]">
                        <span>
                          Step 3: <br /> Save your Spotify List
                          <br /> Image
                        </span>
                      </h2>
                      <p className="mb-8 h-max">
                        You can now preview, change the settings and save your
                        list image that you can post.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="w-full flex justify-center">
                  <button
                    className="btn btn-primary font-bold btn-lg"
                    onClick={() => {
                      requestUserAuth();
                    }}
                  >
                    Connect your Spotify Account to get started!
                  </button>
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
