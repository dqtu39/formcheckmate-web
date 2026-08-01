import type { Metadata, Viewport } from "next";
import { config } from "@/config";
import { hero } from "@/content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: {
    default: `${config.appName} — Barbell form analysis on your iPhone`,
    template: `%s — ${config.appName}`,
  },
  description: hero.subhead,
  openGraph: {
    type: "website",
    siteName: config.appName,
    title: `${config.appName} — Barbell form analysis on your iPhone`,
    description: hero.subhead,
    url: config.siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${config.appName} — Barbell form analysis on your iPhone`,
    description: hero.subhead,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
