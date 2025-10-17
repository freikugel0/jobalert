import type { Metadata } from "next";
import { DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers";
import Navbar from "@/components/navbar";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  weight: "400",
  variable: "--font-dm-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "JobAlert",
    template: "%s · JobAlert",
  },
  description:
    "Dapatkan notifikasi lowongan kerja terkurasi langsung ke Telegram. Filter by title, lokasi, dan stack.",
  applicationName: "JobAlert",
  keywords: [
    "job alert",
    "jobs",
    "lowongan kerja",
    "telegram",
    "developer jobs",
  ],
  creator: "JobAlert",
  publisher: "JobAlert",
  formatDetection: { telephone: false, email: false, address: false },
  alternates: {
    canonical: "/",
    languages: {
      "id-ID": "/id",
      "en-US": "/en",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="scroll-smooth" lang="en" suppressHydrationWarning>
      <body
        className={`${dmSans.variable} ${dmMono.variable} antialiased font-sans`}
      >
        <Providers>
          <Navbar className="sticky top-0" />
          {children}
        </Providers>
      </body>
    </html>
  );
}
