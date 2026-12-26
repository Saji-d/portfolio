import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Caveat, Ephesis } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ParticleField from "@/components/ParticleField";
import AnimationGate from "@/components/AnimationGate";
import { CommandPaletteProvider } from "@/components/command-palette-context";
import RouteProgress from "@/components/ui/RouteProgress";
import ScrollProgress from "@/components/ui/ScrollProgress";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/data/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: "700",
  display: "swap",
  preload: false,
});

const ephesis = Ephesis({
  variable: "--font-ephesis",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.role}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.tagline,
  keywords: [
    "Software Engineer",
    "Full-Stack Software Engineer",
    "AI/ML Engineer",
    "FastAPI",
    "Machine Learning",
    "Next.js",
    "Dhaka",
    "Bangladesh",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | ${SITE.role}`,
    description: SITE.tagline,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE.name} | ${SITE.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | ${SITE.role}`,
    description: SITE.tagline,
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080812",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${caveat.variable} ${ephesis.variable} h-full antialiased`}
    >
      <body id="top" className="min-h-full" suppressHydrationWarning>
        <JsonLd />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ScrollProgress />
        <RouteProgress />
        <ParticleField />
        <AnimationGate />
        <CommandPaletteProvider>
          <Nav />
          <main id="main" className="relative z-10 outline-none">
            {children}
          </main>
          <Footer />
        </CommandPaletteProvider>
      </body>
    </html>
  );
}
