import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Picker - Tempotify",
  description: "Pick a template that you want to display your tracks with.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
