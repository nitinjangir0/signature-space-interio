import { Geist, Geist_Mono } from "next/font/google";

import "../globals.css";

import Header from "@/components/website/Header";
import Footer from "@/components/website/Footer";

/* =========================================================
   FONTS
========================================================= */

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* =========================================================
   SEO METADATA
========================================================= */

export const metadata = {
  title:
    "Best Interior Designer in Jaipur | Signature Space Interio | Rahul Jangir",

  description:
    "Signature Space Interio by Rahul Jangir (RJ) is a premium architecture and interior design studio in Jaipur, offering residential interiors, home interiors, villa interiors, commercial interiors, luxury interior design, 3D visualisation and complete project management.",

  keywords: [
    "best interior designer in Jaipur",
    "best interior designers in Jaipur",
    "interior designer in Jaipur",
    "interior design company in Jaipur",
    "home interior designer in Jaipur",
    "home interior design Jaipur",
    "residential interior designer Jaipur",
    "residential interior design Jaipur",
    "villa interior designer Jaipur",
    "villa interior design Jaipur",
    "commercial interior designer Jaipur",
    "commercial interior design Jaipur",
    "luxury interior designer Jaipur",
    "luxury home interior designer Jaipur",
    "3D interior design Jaipur",
    "3D interior designer Jaipur",
    "architecture and interior designer Jaipur",
    "architecture and interior design Jaipur",
    "premium interior designer Jaipur",
    "Signature Space Interio",
    "Rahul Jangir",
    "Rahul Jangir RJ interior designer",
  ],

  authors: [
    {
      name: "Rahul Jangir (RJ)",
    },
    {
      name: "Signature Space Interio",
    },
  ],

  creator: "Rahul Jangir (RJ) - Signature Space Interio",

  publisher: "Signature Space Interio",

  metadataBase: new URL("https://yourdomain.com"),

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "Best Interior Designer in Jaipur | Signature Space Interio | Rahul Jangir",

    description:
      "Premium architecture and interior design services in Jaipur by Rahul Jangir (RJ). Residential interiors, luxury homes, villas, commercial spaces and professional 3D visualisation.",

    type: "website",

    locale: "en_IN",

    siteName: "Signature Space Interio",

    url: "https://yourdomain.com",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Best Interior Designer in Jaipur | Signature Space Interio",

    description:
      "Premium architecture and interior design studio in Jaipur by Rahul Jangir (RJ).",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

/* =========================================================
   ROOT LAYOUT
========================================================= */

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#eaf0f5]">
        <Header />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}