import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About - Tempotify",
  description: "The purpose and motives for the creation of Tempotify",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
