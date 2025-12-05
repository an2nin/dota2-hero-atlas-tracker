import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteTitle = "Dota 2 Hero Atlas Tracker";
const siteDescription =
  "Track your Dota 2 hero atlas progress with filters, rewards, and locally persisted completion status.";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s | Dota 2 Hero Atlas Tracker",
  },
  description: siteDescription,
  applicationName: siteTitle,
  keywords: [
    "Dota 2",
    "Hero Atlas",
    "Event Tracker",
    "Progress Tracker",
    "Dota 2 heroes",
  ],
  authors: [{ name: "Dota 2 Hero Atlas Tracker contributors" }],
  creator: "Dota 2 Hero Atlas Tracker contributors",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: siteTitle,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
