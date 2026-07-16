import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { BackToTop } from "@/components/layout/back-to-top";
import { FloatingContact } from "@/components/layout/floating-contact";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://youthinproduction.com"),
  title: {
    default: "Youthin Production — Photography & Videography Agency",
    template: "%s — Youthin Production",
  },
  description:
    "Youthin Production is a cinematic photography and videography agency crafting premium visual stories for brands, weddings, and events.",
  keywords: [
    "Youthin Production",
    "photography agency",
    "videography agency",
    "wedding videographer",
    "commercial photography",
    "drone footage",
  ],
  openGraph: {
    title: "Youthin Production — Photography & Videography Agency",
    description:
      "Cinematic photography and videography for brands, weddings, and events.",
    url: "https://youthinproduction.com",
    siteName: "Youthin Production",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Youthin Production",
    description: "Cinematic photography and videography agency.",
  },
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <LoadingScreen />
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <BackToTop />
          <FloatingContact />
        </ThemeProvider>
      </body>
    </html>
  );
}
