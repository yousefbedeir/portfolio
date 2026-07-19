import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Youssef Bedeir | .NET Backend Developer Portfolio",
  description: "Personal portfolio website of Youssef Bedeir Abdelhalim Ali, a results-driven .NET Backend Developer specializing in secure, scalable API architectures, C#, ASP.NET Core, and Entity Framework Core.",
  keywords: [
    ".NET Developer",
    "C# Developer",
    "Backend Engineer",
    "API Developer",
    "ASP.NET Core",
    "Entity Framework Core",
    "Software Engineer Egypt",
    "Youssef Bedeir",
  ],
  authors: [{ name: "Youssef Bedeir" }],
  openGraph: {
    title: "Youssef Bedeir | .NET Backend Developer Portfolio",
    description: "Results-driven .NET Backend Developer with hands-on experience building secure, scalable, and high-performance applications using C#, ASP.NET, and Entity Framework Core.",
    url: "https://yousefbedeir.vercel.app",
    siteName: "Youssef Bedeir Portfolio",
    images: [
      {
        url: "/profile.jpg",
        width: 800,
        height: 800,
        alt: "Youssef Bedeir - .NET Backend Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Youssef Bedeir | .NET Backend Developer Portfolio",
    description: "Results-driven .NET Backend Developer with hands-on experience building secure, scalable, and high-performance applications.",
    images: ["/profile.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-bg-darker text-slate-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
