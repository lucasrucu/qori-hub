import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { cn } from "@/lib/utils";

import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const DESCRIPTION =
  "Qori is the name Lucas Ruiz builds and ships products under: Tupu, a coaching platform for endurance athletes, Kallpa, an indoor trainer you ride while a film plays, and software that takes manual data work off large industrial projects.";

// The title template names the site once; each route sets its own title and
// its own canonical. The canonical used to live here, which made every route
// tell search engines that the home page was the real copy.
export const metadata: Metadata = {
  metadataBase: new URL("https://qori.land"),
  title: { default: "Qori · Lucas Ruiz", template: "%s · Qori" },
  description: DESCRIPTION,
  authors: [{ name: "Lucas Ruiz", url: "https://qori.land" }],
  openGraph: {
    siteName: "Qori",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    // TODO: Lucas pastes his Google Search Console verification token here,
    // e.g. google: "abc123..." (the HTML tag method's content value).
    // Alternative that needs no code change: verify the domain via a DNS TXT
    // record in the qori.land registrar instead of this meta tag.
  },
};

export const viewport: Viewport = {
  themeColor: "#F1AE04",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("motion-safe:scroll-smooth", geistSans.variable, geistMono.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
