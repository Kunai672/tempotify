import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tempotify Auth Redirect",
  description: "Please wait a few seconds while we redirect you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
