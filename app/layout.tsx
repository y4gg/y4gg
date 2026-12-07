import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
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
        <header className="site-header flex min-h-13 justify-between gap-4 border-b font-mono">
          <Link href="/" className="flex items-center px-4 sm:px-8">
            <Image
              src="/y4logo.svg"
              alt="y4.gg"
              width={32}
              height={32}
              loading="eager"
            />
          </Link>
          <a
            href="https://account.y4.gg"
            className="flex items-center gap-2 border-l px-4 text-sm font-bold underline-offset-4 hover:underline sm:px-8"
          >
            y4accounts <span aria-hidden="true">↗</span>
          </a>
        </header>
        {children}
      </body>
    </html>
  );
}
