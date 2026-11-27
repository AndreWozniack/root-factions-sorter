import type { Metadata, Viewport } from "next";
import { Fraunces, Alegreya } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600", "800", "900"],
});

const alegreya = Alegreya({
  variable: "--font-alegreya",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e8dbbd",
};

export const metadata: Metadata = {
  title: "Root Sorter",
  description: "A Root faction sorter tool",
  appleWebApp: {
    capable: true,
    title: "Root Sorter",
    statusBarStyle: "default",
  },
  icons: {
    icon: [{ url: "/malandroIcon.png" }, { url: "/icon.png" }],
    shortcut: "/malandroIcon.png",
    apple: "/malandroIcon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${alegreya.variable}`}>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
