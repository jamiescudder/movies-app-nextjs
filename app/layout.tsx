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
  title: "Movie Hub - Top Movies & Highest Rated Films",
  description: "Discover the top movies of the month and highest rated films. Browse popular and critically acclaimed movies with ratings, reviews, and more.",
  keywords: ["movies", "films", "IMDB", "ratings", "top movies", "highest rated", "movie reviews"],
  authors: [{ name: "Movie Hub" }],
  openGraph: {
    title: "Movie Hub - Top Movies & Highest Rated Films",
    description: "Discover the top movies of the month and highest rated films",
    type: "website",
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
