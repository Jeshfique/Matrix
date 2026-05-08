import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Matrix Engineering - Powering the Future",
  description: "Leading innovator in electrical engineering solutions. High-voltage power systems, automation, circuit design, and industrial solutions.",
  keywords: ["Matrix Engineering", "Electrical Engineering", "Power Systems", "Automation", "Industrial Solutions"],
  authors: [{ name: "Matrix Engineering" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Matrix Engineering",
    description: "Powering the future of electrical engineering",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Matrix Engineering",
    description: "Powering the future of electrical engineering",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
