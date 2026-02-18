import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://peakpull.org"),
  title: {
    default: "Peak Pull — Measure Peak Force for Personal Trainers",
    template: "%s | Peak Pull",
  },
  description:
    "Connect BLE scales, measure peak force, detect L/R imbalances, and track client progress. The essential app for personal trainers.",
  openGraph: {
    title: "Peak Pull — Measure Peak Force",
    description:
      "Connect BLE scales, measure peak force, detect L/R imbalances, and track client progress.",
    url: "https://peakpull.org",
    siteName: "Peak Pull",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peak Pull — Measure Peak Force",
    description:
      "Connect BLE scales, measure peak force, detect L/R imbalances, and track client progress.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Peak Pull",
              operatingSystem: "iOS, Android",
              applicationCategory: "HealthApplication",
              description:
                "Connect BLE scales, measure peak force, and track client progress.",
              offers: [
                {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                  name: "Free",
                },
              ],
              author: {
                "@type": "Organization",
                name: "Peak Pull",
                url: "https://peakpull.org",
                contactPoint: {
                  "@type": "ContactPoint",
                  email: "contact@peakpull.org",
                  contactType: "customer service",
                },
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
