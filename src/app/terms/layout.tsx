import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions - Tempotify",
  description: "Terms & Conditions for using Tempotify",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
