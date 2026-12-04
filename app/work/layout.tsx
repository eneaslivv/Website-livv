import type { Metadata } from "next"
import { SITE_URL } from "@/lib/seo/structured-data"

export const metadata: Metadata = {
  title: "Work | LIVV",
  description:
    "Websites, digital products and brands designed and built by LIVV — Webflow, Framer, Next.js, React Native, and Shopify projects shipped for founders and agencies in the US, UK, and Latin America.",
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    title: "Work | LIVV",
    description:
      "Portfolio of digital products and marketing surfaces designed and built by LIVV, a creative engineering studio in Buenos Aires.",
    url: `${SITE_URL}/work`,
    siteName: "LIVV",
    images: [{ url: "/assets/og-image.png", width: 1200, height: 630, alt: "LIVV" }],
  },
}

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/work#collection`,
  name: "Work | LIVV",
  description:
    "Portfolio of digital products, websites, and brand systems designed and built by LIVV.",
  url: `${SITE_URL}/work`,
  publisher: { "@id": `${SITE_URL}#organization` },
  inLanguage: ["en", "es"],
  about: "Creative engineering studio portfolio",
}

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/work` },
  ],
}

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  )
}
