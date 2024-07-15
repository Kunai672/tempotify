import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact - Tempotify",
  description: "For comments, suggestions and reaching out.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
