import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://winwinmaw2027.netlify.app"),
  title: "Win Win Maw | Full-Stack Developer & Project Lead",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  description:
    "Explore Win Win Maw's portfolio of full-stack development, software architecture, UI/UX design, and engineering leadership work.",
  applicationName: "Win Win Maw Portfolio",
  authors: [{ name: "Win Win Maw" }],
  keywords: [
    "Win Win Maw",
    "Full-Stack Developer",
    "Software Engineer",
    "Software Architect",
    "Project Lead",
    "React",
    "Next.js",
    "Node.js",
    "UI/UX Design",
  ],
  openGraph: {
    title: "Win Win Maw | Full-Stack Developer & Project Lead",
    description:
      "Portfolio of Win Win Maw, featuring full-stack development, software architecture, UI/UX design, and engineering leadership.",
    type: "profile",
    siteName: "Win Win Maw Portfolio",
    images: [
      {
        url: "/mockup.png",
        width: 2906,
        height: 1594,
        alt: "Win Win Maw portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Win Win Maw | Full-Stack Developer & Project Lead",
    description:
      "Portfolio of Win Win Maw, featuring full-stack development, software architecture, UI/UX design, and engineering leadership.",
    images: ["/mockup.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}