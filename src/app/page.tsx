"use client";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import Link from "next/link";
import { FlipWords } from "@/components/aceternity/FlipWords";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUserContext } from "../../public/utils/context/UserContext";
import requestUserAuth from "../../public/utils/spotify/auth/requestUserAuth";

export default function Home() {
  const [words, setWords] = useState([
    "beautiful",
    "pretty",
    "aesthetic",
    "gorgeous",
    "catchy",
  ]);

  const router = useRouter();
  const userCtx = useUserContext();

  return (
    <>
      <Navbar />
      <main className="flex">
        <div className="hero bg-base-200 md:min-h-screen">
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
              <div className="ml-4">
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
                      // requestUserAuth();
                    }
                  }}
                >
                  Get Started
                </button>
              </div>
            </div>

            <div className="w-full flex justify-center">
              {/* <div className="mockup-phone border-primary min-w-max scale-50 md:scale-75 lg:scale-90 xl:scale-100"> */}
              <div className="mockup-phone border-primary h-auto min-w-60 w-1/2 md:w-4/5 md:max-w-72 lg:max-w-80">
                <div className="camera"></div>
                <div className="display">
                  <div className="pt-5 px-3 bg-white">
                    <img src="/images/templates/newspaper/template-image.jpg" />
                  </div>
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
