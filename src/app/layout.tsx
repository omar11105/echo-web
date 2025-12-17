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
  metadataBase: new URL("https://useecho.app"),
  title: "Echo - A New Way to Reflect",
  description: "Hear and be heard. A safe space for emotional connection through voice.",
  keywords: ["emotional wellness", "voice connection", "anonymous sharing", "mental health"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Echo - A New Way to Reflect",
    description: "Hear and be heard. A safe space for emotional connection through voice.",
    url: "/",
    siteName: "Echo",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/Landing.svg",
        width: 1200,
        height: 630,
        alt: "Echo mobile preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Echo - A New Way to Reflect",
    description: "Hear and be heard. A safe space for emotional connection through voice.",
    images: ["/Landing.svg"],
  },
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
