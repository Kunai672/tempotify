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
                    Privacy Policy
                  </h1>
                  <p className="text-center">Effective Date: July 16 2024</p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    1. Introduction
                  </h2>
                  <p>
                    Welcome to Tempotify ("we," "our," "us"). We are committed
                    to protecting your privacy. This Privacy Policy explains how
                    we collect, use, disclose, and safeguard your information
                    when you visit our website{" "}
                    <Link
                      target="_blank"
                      className="link"
                      href="https://tempotify.app"
                    >
                      https://tempotify.app
                    </Link>{" "}
                    ("Site"). Please read this Privacy Policy carefully. If you
                    do not agree with the terms of this Privacy Policy, please
                    do not access the Site.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    2. Information We Collect
                  </h2>
                  <p>We collect the following information from you:</p>
                  <ul className="list-disc ml-6">
                    <li>
                      Username: Your chosen identifier for logging into the
                      Site.
                    </li>
                    <li>
                      Email Address: To communicate with you and provide you
                      with updates or information related to our services.
                    </li>
                    <li>
                      Country: To understand the geographical distribution of
                      our users and tailor content accordingly.
                    </li>
                  </ul>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    3. How We Use Your Information
                  </h2>
                  <p>We use your information for the following purposes:</p>
                  <ul className="list-disc ml-6">
                    <li>To provide, operate, and maintain our Site.</li>
                    <li>To improve, personalize, and expand our Site.</li>
                    <li>
                      To communicate with you, including sending updates,
                      newsletters, or other information.
                    </li>
                    <li>
                      To monitor and analyze usage and trends to enhance your
                      experience on our Site.
                    </li>
                    <li>
                      To comply with legal obligations and enforce our terms and
                      policies.
                    </li>
                  </ul>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    4. How We Share Your Information
                  </h2>
                  <p>
                    We do not sell, trade, or otherwise transfer your personal
                    information to outside parties except as follows:
                  </p>
                  <ul className="list-disc ml-6">
                    <li>
                      Service Providers: We may share your information with
                      third-party service providers who assist us in operating
                      our Site or conducting our business, provided they agree
                      to keep this information confidential.
                    </li>
                    <li>
                      Legal Requirements: We may disclose your information if
                      required to do so by law or in response to valid requests
                      by public authorities (e.g., a subpoena or court order).
                    </li>
                  </ul>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    5. Data Security
                  </h2>
                  <p>
                    We implement a variety of security measures to maintain the
                    safety of your personal information. However, no method of
                    transmission over the internet or electronic storage is 100%
                    secure. Therefore, while we strive to protect your personal
                    information, we cannot guarantee its absolute security.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    6. Your Data Protection Rights
                  </h2>
                  <p>
                    Depending on your location, you may have certain rights
                    regarding your personal information, including:
                  </p>
                  <ul className="list-disc ml-6">
                    <li>
                      Access: You can request access to the personal information
                      we hold about you.
                    </li>
                    <li>
                      Correction: You can request that we correct any
                      inaccuracies in your personal information.
                    </li>
                    <li>
                      Deletion: You can request the deletion of your personal
                      information, subject to certain legal exceptions.
                    </li>
                    <li>
                      Opt-Out: You can opt-out of receiving marketing
                      communications from us by following the unsubscribe
                      instructions in those communications.
                    </li>
                  </ul>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    7. Cookies and Tracking Technologies
                  </h2>
                  <p>
                    Our Site may use cookies and other tracking technologies to
                    enhance your browsing experience. You can set your browser
                    to refuse cookies or to alert you when cookies are being
                    sent. However, if you do not accept cookies, some features
                    of our Site may not function properly.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    8. Changes to This Privacy Policy
                  </h2>
                  <p>
                    We may update this Privacy Policy from time to time. We will
                    notify you of any changes by posting the new Privacy Policy
                    on this page and updating the "Effective Date" at the top.
                    We encourage you to review this Privacy Policy periodically
                    for any changes.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    9. Contact Us
                  </h2>
                  <p>
                    If you have any questions about this Privacy Policy, please
                    contact us at:{" "}
                    <Link
                      target="_blank"
                      className="link"
                      href="https://tempotify.app/contact"
                    >
                      https://tempotify.app/contact
                    </Link>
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
