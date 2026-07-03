import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Co-Rider — Realtime Convoy Coordination",
  description:
    "Synchronize your ride. The premium mobility platform for coordinated convoys and seamless group exploration.",
  keywords: ["convoy", "ride", "realtime", "group ride", "navigation", "GPS"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#003422",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="font-sans min-h-[100dvh] bg-background text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}
