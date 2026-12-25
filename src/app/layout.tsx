import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.name} | ${site.role}`,
  description: `Portfolio of ${site.name}, a ${site.role} in ${site.location}. Cross-platform Android and iOS apps built with Flutter, Dart, Node.js, Firebase and REST APIs.`,
  keywords: [
    "Flutter Developer",
    "Mobile App Developer",
    "Dart",
    "Android",
    "iOS",
    "Node.js",
    "Firebase",
    "REST APIs",
    "Razorpay",
    "Cashfree",
    "Mumbai",
  ],
};

// Runs before first paint so the saved (or system) theme is applied without a flash.
const themeScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=d?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
