import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact LIVV | Start your project",
  description:
    "Get in touch with LIVV. Tell us about your project and let's explore how we can build something exceptional together. No commitment required.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact LIVV | Start your project",
    description:
      "Get in touch with LIVV. Tell us about your project and let's build something exceptional together.",
    url: "https://livvvv.com/contact",
    images: [{ url: "/assets/og-image.png", width: 1200, height: 630, alt: "LIVV" }],
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
