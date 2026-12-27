import type { Metadata, Viewport } from "next";
import { config } from "@/config";
import { hero } from "@/content";
import "./globals.css";

const title = `${config.appName}: squat depth check on your iPhone`;

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: {
    default: title,
    template: `%s · ${config.appName}`,
  },
  description: hero.subhead,
  openGraph: {
    type: "website",
    siteName: config.appName,
    title,
    description: hero.subhead,
    url: config.siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: hero.subhead,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="button fixed top-2 left-2 z-[60] -translate-y-24 focus:translate-y-0"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
