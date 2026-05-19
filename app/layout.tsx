import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "Meta Ads Expert in Nepal | Customer Growth for Small Businesses",
  description: "Meta Ads portfolio website for a Nepali performance marketer helping small businesses generate more local inquiries, leads, and sales from Facebook and Instagram.",
  openGraph: {
    title: "Meta Ads Expert in Nepal | Customer Growth for Small Businesses",
    description: "A conversion-focused portfolio for a Meta Ads expert helping small Nepali businesses turn Facebook and Instagram into a predictable customer acquisition channel.",
    url: "https://example.com",
    siteName: "Meta Ads Expert Nepal",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Meta Ads Expert in Nepal | Customer Growth for Small Businesses",
    description: "Get more local inquiries, more leads, and more consistent sales with a practical Meta Ads system built for small businesses in Nepal."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
