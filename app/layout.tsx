import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navigation";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ambeshwari.com"),
  title: { default: "Ambeshwari — Premium Biology & Science Education", template: "%s | Ambeshwari" },
  description:
    "Trusted by hundreds of students. Concept-based Biology and Science education for Classes 9–12 across CBSE, ICSE, and International Boards.",
  keywords: ["Biology tutor", "Science teacher", "CBSE", "ICSE", "IB", "IGCSE", "online classes", "Ambeshwari"],
  openGraph: {
    title: "Ambeshwari — Premium Biology & Science Education",
    description: "Concept-based learning with 15+ years of teaching excellence.",
    url: "https://ambeshwari.com",
    siteName: "Ambeshwari",
    locale: "en_IN",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="antialiased">
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
