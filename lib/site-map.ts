// The site map the footer carries on every page (brand strategy, phase 1). The menu keeps
// five entries; everything else (partner pages, landings and the Spanish pages) is linked
// from here, so no page is left without an internal link.

export interface SiteMapGroup {
  title: string
  links: { label: string; href: string }[]
  /** Language of the labels, when it isn't the site's English. */
  lang?: string
}

export const SITE_MAP: SiteMapGroup[] = [
  {
    title: "Studio",
    links: [
      { label: "Work", href: "/work" },
      { label: "Services", href: "/services" },
      { label: "Software", href: "/products" },
      { label: "Journal", href: "/blog" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Digital products", href: "/services/product-strategy-ui" },
      { label: "Websites", href: "/services/creative-engineering" },
      { label: "Custom software", href: "/services/custom-software-development" },
      { label: "AI integration", href: "/services/ai-integration" },
      { label: "Motion & brand", href: "/services/motion-narrative" },
      { label: "Nearshore development", href: "/services/nearshore-development" },
    ],
  },
  {
    title: "Work with us",
    links: [
      { label: "For studios and agencies", href: "/agencies" },
      { label: "White-label Framer", href: "/white-label-framer-development" },
      { label: "For startups", href: "/product-design-development-for-startups" },
      { label: "Consumer brands", href: "/cpg" },
      { label: "Resources", href: "/resources" },
    ],
  },
  {
    title: "En español",
    lang: "es",
    links: [
      { label: "Software a medida", href: "/software-a-medida" },
      { label: "Desarrollo de apps", href: "/desarrollo-de-apps" },
      { label: "Diseño a medida", href: "/diseno-a-medida" },
      { label: "Automatización con IA", href: "/automatizacion-con-ia" },
      { label: "Agentes de IA", href: "/agentes-de-ia" },
      { label: "Bots de WhatsApp", href: "/bots-de-whatsapp" },
      { label: "Dashboards a medida", href: "/dashboards-a-medida" },
      { label: "CRM a medida", href: "/crm-a-medida" },
      { label: "Software para estudios jurídicos", href: "/software-para-estudios-juridicos" },
      { label: "Software para gastronomía", href: "/software-para-gastronomia" },
      { label: "Diagnóstico de automatización", href: "/diagnostico-de-automatizacion" },
      { label: "n8n vs Make vs a medida", href: "/n8n-vs-make-vs-desarrollo-a-medida" },
      { label: "ChatGPT vs un agente a medida", href: "/chatgpt-vs-agente-de-ia-a-medida" },
      { label: "Agencias de automatización", href: "/mejores-agencias-automatizacion-ia-argentina" },
    ],
  },
]
