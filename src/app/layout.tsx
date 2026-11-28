import type { Metadata } from "next";
import "./globals.css";
import UserContextProvider from "../../public/utils/context/UserContext";
import AccessTokenChecker from "@/components/root/AccessTokenChecker";

export const metadata: Metadata = {
  title: "Tempotify | Your Spotify Listening Aesthetic",
  description: "Same most played tracks, futuristic Slyte-inspired aesthetic.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="forest">
      <head>
        <meta name="google-adsense-account" content="ca-pub-7626230053400613" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0a0a0a] text-[#ededed] font-sans antialiased min-h-screen selection:bg-[#1DB954]/30 selection:text-white">
        <UserContextProvider>
          <AccessTokenChecker>{children}</AccessTokenChecker>
        </UserContextProvider>
      </body>
    </html>
  );
}
