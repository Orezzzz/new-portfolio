import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Guru K | Senior Front-End Developer",
  description:
    "Static portfolio of Guru K: React, Next.js (SSR/SSG), TypeScript, Micro Frontends, and UI performance.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-950 text-zinc-50 antialiased">
        {children}
      </body>
    </html>
  );
}
