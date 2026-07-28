import { headers } from "next/headers";
import "./globals.css";

const title = "VestaFi — Apartment Ownership, Built Together";
const description =
  "Apply to join a private East African society built around specific apartments, documented operations, and rental income based on actual performance.";

export async function generateMetadata() {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "vestafi-society-preview";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const origin = `${protocol}://${host}`;

  return {
    metadataBase: new URL(origin),
    title,
    description,
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: origin,
      siteName: "VestaFi",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1731,
          height: 909,
          alt: "VestaFi — Apartment Ownership, Built Together",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${origin}/og.png`],
    },
  };
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071d17",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "VestaFi",
  legalName: "Zenolius Holdings Limited",
  url: "https://www.vestafi.co/",
  email: "hq@vestafi.co",
  founder: {
    "@type": "Person",
    name: "Hakiza Ronald",
  },
  areaServed: "East Africa",
  description:
    "A private, invitation-based apartment co-ownership society operating from Kampala, Uganda.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
