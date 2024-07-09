import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Spotify lists - Tempotify",
  description: "View your favorite artists and tracks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
