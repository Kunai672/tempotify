"use client";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import Link from "next/link";

export default function TermsPage() {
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
                    Terms & Conditions
                  </h1>
                  <p className="text-center">Effective Date: July 16 2024</p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    1. Introduction
                  </h2>
                  <p>
                    Welcome to Tempotify ("we," "our," or "us"). By accessing or
                    using our website{" "}
                    <Link
                      target="_blank"
                      className="link"
                      href="https://tempotify.app"
                    >
                      https://tempotify.app
                    </Link>{" "}
                    (the "Site"), you agree to be bound by these Terms and
                    Conditions and our Privacy Policy. If you do not agree to
                    these terms, please do not use the Site.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    2. Use of the Site
                  </h2>
                  <p>
                    You agree to use the Site for lawful purposes only. You
                    shall not engage in any activity that disrupts or interferes
                    with the Site or its servers.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    3. User Responsibilities
                  </h2>
                  <p>
                    You are responsible for maintaining the confidentiality of
                    your account information and for all activities that occur
                    under your account. You agree to notify us immediately of
                    any unauthorized use of your account.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    4. Intellectual Property
                  </h2>
                  <p>
                    All content, trademarks, and other intellectual property on
                    the Site are the property of Tempotify or its licensors. You
                    may not reproduce, distribute, or otherwise use any content
                    from the Site without our express written permission.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    5. Privacy Policy
                  </h2>
                  <p>
                    Your use of the Site is also governed by our Privacy Policy,
                    which can be found at{" "}
                    <Link
                      target="_blank"
                      className="link"
                      href="https://tempotify.app/privacy"
                    >
                      https://tempotify.app/privacy
                    </Link>
                    . By using the Site, you consent to the practices described
                    in the Privacy Policy.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    6. Termination
                  </h2>
                  <p>
                    We reserve the right to terminate or suspend your access to
                    the Site at our sole discretion, without notice, for conduct
                    that we believe violates these Terms or is harmful to other
                    users.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    7. Limitation of Liability
                  </h2>
                  <p>
                    To the fullest extent permitted by law, Tempotify is not
                    liable for any indirect, incidental, or consequential
                    damages arising from your use of the Site or inability to
                    access the Site.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    8. Governing Law
                  </h2>
                  <p>
                    These Terms and Conditions are governed by and construed in
                    accordance with the laws of the Republic of the Philippines,
                    without regard to its conflict of law principles.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    9. Dispute Resolution
                  </h2>
                  <p>
                    Any disputes arising under or in connection with these Terms
                    shall be resolved through arbitration located in the
                    Republic of the Philippines.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    10. Changes to Terms
                  </h2>
                  <p>
                    We reserve the right to update or modify these Terms and
                    Conditions at any time. Your continued use of the Site after
                    any changes constitutes your acceptance of the new Terms.
                  </p>
                </div>
                <div className="w-full md:w-[30rem] mb-8 text-left">
                  <h2 className="text-2xl font-bold mb-4 text-left">
                    11. Contact Us
                  </h2>
                  <p>
                    If you have any questions about these Terms and Conditions,
                    please contact us at{" "}
                    <Link
                      target="_blank"
                      className="link"
                      href="https://tempotify.app/contact"
                    >
                      https://tempotify.app/contact
                    </Link>
                    .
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
