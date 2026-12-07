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
        <header className="site-header flex items-center justify-between gap-4 border-b-[3px] p-4 font-mono sm:px-8">
          <Link
            href="/"
            className="text-2xl font-black tracking-tighter underline-offset-4 hover:underline"
          >
            y4.gg
          </Link>
          <a
            href="https://account.y4.gg"
            className="account-link inline-flex min-h-11 items-center border-2 text-sm font-bold"
          >
            <span className="px-3">y4accounts</span>
            <span
              aria-hidden="true"
              className="grid w-10 place-items-center self-stretch border-l-2 text-xl leading-none"
            >
              ↗
            </span>
          </a>
        </header>
        {children}
      </body>
    </html>
  );
}
