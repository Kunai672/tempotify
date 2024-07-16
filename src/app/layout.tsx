import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import UserContextProvider from "../../public/utils/context/UserContext";
import AccessTokenChecker from "@/components/root/AccessTokenChecker";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tempotify",
  description: "Same most played tracks, different aesthetics.",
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
      </head>
      <body className={inter.className}>
        <UserContextProvider>
          <AccessTokenChecker>{children}</AccessTokenChecker>
        </UserContextProvider>
      </body>
    </html>
  );
}
