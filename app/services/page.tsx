import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { WorkModelSection } from "@/components/sections/work-model-section"
import { PricingSection } from "@/components/sections/pricing-section"
import { FooterSection } from "@/components/sections/footer-section"
import { SITE_URL } from "@/lib/seo/structured-data"
import { SITE_MAP } from "@/lib/site-map"

const TITLE = "Services | LIVV"
const DESCRIPTION =
  "Websites, digital products, custom software, AI integration and motion, designed and built by LIVV, a creative engineering studio in Buenos Aires."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/services`,
    siteName: "LIVV",
    images: [{ url: "/assets/og-image.png", width: 1200, height: 630, alt: "LIVV, creative engineering studio" }],
  },
}

/** Every service page, in the order of the home's "What we do". The copy comes from each page. */
const SERVICE_PAGES = [
  {
    title: "Digital products",
    body: "Platforms, apps, internal tools and working prototypes, from the first sketch to production.",
    href: "/services/product-strategy-ui",
  },
  {
    title: "Websites",
    body: "Marketing sites and launches, designed and coded, with motion and 3D when they earn their place.",
    href: "/services/creative-engineering",
  },
  {
    title: "Custom software",
    body: "Business applications, internal tools and SaaS MVPs, designed and built end to end by one senior team.",
    href: "/services/custom-software-development",
  },
  {
    title: "AI integration",
    body: "AI built around one operational job: agents, RAG systems and Claude or OpenAI integrations in production.",
    href: "/services/ai-integration",
  },
  {
    title: "Motion & brand",
    body: "Product films, 3D and launch content that make an idea easy to understand.",
    href: "/services/motion-narrative",
  },
  {
    title: "Nearshore development",
    body: "A senior team in Buenos Aires working US East Coast hours, in English and Spanish.",
    href: "/services/nearshore-development",
  },
]

const OTHER_GROUPS = SITE_MAP.filter((group) => group.title === "Work with us" || group.lang === "es")

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1a1a1a]">
      <Navbar />
      <main>
        <header className="mx-auto max-w-7xl px-6 md:px-20 pt-32 md:pt-40 pb-12 md:pb-16">
          <span className="mb-5 block text-[10px] uppercase tracking-[0.24em] text-[#787168]">LIVV / Services</span>
          <h1 className="max-w-3xl text-4xl font-light leading-[1.08] tracking-[-0.04em] md:text-5xl lg:text-[56px] text-balance">
            What we do
          </h1>
          <p className="mt-6 max-w-xl text-sm md:text-base leading-relaxed text-[#625d55]">
            Websites, digital products and prototypes for companies that make ambitious things. The same senior team
            takes a project from the first sketch to production.
          </p>
        </header>

        <section aria-label="Services" className="mx-auto max-w-7xl px-6 md:px-20 pb-8">
          <ul className="border-t border-[#d9d3c7]">
            {SERVICE_PAGES.map((service) => (
              <li key={service.href} className="border-b border-[#d9d3c7]">
                <Link
                  href={service.href}
                  className="group grid grid-cols-[1fr_auto] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto] items-baseline gap-x-8 gap-y-2 py-7 md:py-9"
                >
                  <h2 className="text-2xl md:text-3xl font-light tracking-tight">{service.title}</h2>
                  <p className="order-3 md:order-none col-span-2 md:col-span-1 text-sm md:text-base font-light leading-relaxed text-[#625d55]">
                    {service.body}
                  </p>
                  <ArrowUpRight
                    className="order-2 md:order-none w-5 h-5 text-[#1a1a1a]/40 transition-all duration-300 group-hover:text-[#C4A35A] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <WorkModelSection id="how-we-work" />

        <PricingSection id="pricing" />

        <section aria-label="More ways to work with us" className="mx-auto max-w-7xl px-6 md:px-20 py-16 md:py-24 border-t border-[#e3ded5]">
          <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
            {OTHER_GROUPS.map((group) => (
              <div key={group.title} lang={group.lang}>
                <h2 className="mb-5 text-[10px] uppercase tracking-[0.24em] text-[#787168]">{group.title}</h2>
                <ul className={group.links.length > 8 ? "sm:columns-2 gap-x-10" : undefined}>
                  {group.links.map((link) => (
                    <li key={link.href} className="break-inside-avoid">
                      <Link href={link.href} className="inline-block py-1.5 text-[15px] font-light text-[#1a1a1a]/80 hover:text-[#1a1a1a] transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
      <div className="border-t border-[#e3ded5] bg-[#FDFCF8]">
        <FooterSection id="contact" />
      </div>
    </div>
  )
}
