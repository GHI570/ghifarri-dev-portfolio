import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PROFILE } from "@/content/profile";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: `${PROFILE.brandFull} | ${PROFILE.role}`,
    template: `%s | ${PROFILE.brandFull}`,
  },
  description: PROFILE.lead,
  openGraph: {
    title: `${PROFILE.brandFull} | ${PROFILE.role}`,
    description: PROFILE.lead,
    url: PROFILE.siteUrl,
    siteName: PROFILE.brandFull,
    type: "website",
    images: [
      {
        url: "/images/3d/hero-3d-orbital.jpg",
        width: 1200,
        height: 900,
        alt: `${PROFILE.brandFull} portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.brandFull} | ${PROFILE.role}`,
    description: PROFILE.lead,
    images: ["/images/3d/hero-3d-orbital.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    alternateName: PROFILE.brandFull,
    jobTitle: PROFILE.role,
    email: `mailto:${PROFILE.email}`,
    url: PROFILE.siteUrl,
    description: PROFILE.lead,
    sameAs: [
      "https://github.com/GHI570",
      "https://www.linkedin.com/in/ghifarri-fadyan-6b635342a",
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col bg-bg text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
