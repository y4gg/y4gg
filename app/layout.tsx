import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "y4.gg",
  description: "This is y4.gg's collection of projects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="site-header flex min-h-13 justify-between gap-4 border-b-[3px] font-mono">
          <Link
            href="/"
            className="flex items-center px-4 text-2xl font-black tracking-tighter underline-offset-4 hover:underline sm:px-8"
          >
            y4.gg
          </Link>
          <a
            href="https://account.y4.gg"
            className="flex items-center gap-2 border-l-2 px-4 text-sm font-bold underline-offset-4 hover:underline sm:px-8"
          >
            y4accounts <span aria-hidden="true">↗</span>
          </a>
        </header>
        {children}
      </body>
    </html>
  );
}
