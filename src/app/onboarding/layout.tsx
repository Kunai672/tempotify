import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get Started - Tempotify",
  description: "Get started with using Tempotify in 3 easy steps",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
