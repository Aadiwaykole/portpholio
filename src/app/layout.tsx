import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import { themeScript } from "@/components/ThemeToggle";
import "./globals.css";

// Fonts are downloaded at build time and served from this site (no layout shift).
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-face", display: "swap" });

const description =
  "Aditya Waykole: full-stack & AI developer and final-year AIML engineering student in Pune. Projects in Next.js, TypeScript, Node.js, FastAPI, LangChain and RAG.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} | ${profile.title}`,
  description,
  authors: [{ name: profile.name }],
  keywords: ["Aditya Waykole", "Full-Stack Developer", "AI Developer", "Next.js", "RAG", "LangChain", "Pune"],
  icons: { icon: profile.photo },
  openGraph: {
    type: "website",
    url: "/",
    title: `${profile.name} | ${profile.title}`,
    description,
    siteName: profile.name,
    images: [{ url: profile.photo, alt: profile.name }],
  },
  twitter: { card: "summary", title: `${profile.name} | ${profile.title}`, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#161528" },
    { media: "(prefers-color-scheme: light)", color: "#fff9ed" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the theme script changes data-theme before React loads, on purpose.
    <html lang="en" data-theme="light" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
