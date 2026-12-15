import type { Metadata } from "next";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "./globals.css";
import { company as c, photo } from "../lib/content";
const title = c.name + " | CCTV & Electronic Security",
  description =
    "Explore CCTV installation, access control, smart home security and maintenance for homes and businesses in Kerala.";
export const metadata: Metadata = {
  metadataBase: new URL(c.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", title, description, images: [photo("hero")] },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [photo("hero")],
  },
};
const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: c.name,
  url: c.url,
  logo: c.url + "/brand.webp",
  telephone: c.office,
  email: c.email,
  address: c.address,
  sameAs: [c.instagram],
  hasMap: c.map,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }}
        />
        {children}
      </body>
    </html>
  );
}
