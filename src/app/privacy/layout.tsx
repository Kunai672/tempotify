import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - Tempotify",
  description: "Privacy Policy for Tempotify",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
