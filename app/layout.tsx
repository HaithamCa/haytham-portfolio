import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { themeInitScript } from "@/lib/theme";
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
  metadataBase: new URL("https://hythink.ca"),
  title: {
    default: "Hytham Defrawy — Full-Stack Software Developer | hythink.ca",
    template: "%s | Hytham Defrawy (hythink.ca)",
  },
  description:
    "Official website of Hytham Defrawy (hythink.ca) — Full-Stack Software Developer based in Mississauga, ON specializing in React, TypeScript, Next.js, Node.js, C#/.NET, and PostgreSQL.",
  keywords: [
    "hythink",
    "hythink.ca",
    "Hytham Defrawy",
    "Haitham Eldafrawy",
    "Full-Stack Developer",
    "Software Developer Mississauga",
    "React Developer Toronto",
    "TypeScript",
    "Next.js",
    "Node.js",
    "C# .NET Developer",
    "PostgreSQL",
  ],
  authors: [{ name: "Hytham Defrawy", url: "https://hythink.ca" }],
  openGraph: {
    title: "Hytham Defrawy — Full-Stack Software Developer | hythink.ca",
    description:
      "Full-Stack Software Developer in Mississauga, ON. Explore live web applications, interactive case studies, and verified 5.0★ Riipen employer reviews.",
    url: "https://hythink.ca",
    type: "website",
    locale: "en_CA",
    siteName: "Hythink — Hytham Defrawy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hytham Defrawy — Full-Stack Software Developer | hythink.ca",
    description:
      "Full-Stack Software Developer in Mississauga, ON specializing in React, TypeScript, Node.js, C#/.NET, and PostgreSQL.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-[var(--background)] text-[var(--foreground)]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
