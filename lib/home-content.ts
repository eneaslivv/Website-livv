// Copy and curation for the homepage (brand strategy, phase 1).
// The home sells first: hero, proof (selected work and clients), offer (services and software),
// then attitude (journal and manifesto) and contact. Labs, Objects and gatherings stay out until
// they meet their threshold (three documented experiments, a photographed prototype, a first gathering).

/**
 * Boom Supersonic and Atomic Machines were built with CC Studio. Naming them on the home needs
 * CC Studio's OK: until then they stay on /work only and the home uses other cases.
 */
export const CC_STUDIO_CASES_ON_HOME = false

/** One card of "Selected work": Client · What we did · Year. */
export interface SelectedWorkEntry {
  /** Case page: /projects/[slug]. */
  slug: string
  client: string
  /** What LIVV did, in a few words. Written here because the CMS category mixes industry and discipline. */
  role: string
  /** Fallbacks for when the CMS can't be reached. The live title, year and cover come from it. */
  year: string
  cover: string
}

const CC_STUDIO_CASES: SelectedWorkEntry[] = [
  { slug: "boom-supersonic", client: "Boom Supersonic", role: "Web prototype, front-end and motion", year: "2026", cover: "/images/boom-supersonic/cover.webp" },
  { slug: "atomic-machines", client: "Atomic Machines", role: "Launch site, front-end and motion", year: "2026", cover: "/images/atomic-machines/cover.webp" },
]

const CASES = {
  pliego: { slug: "pliego", client: "Pliego", role: "Brand, website and 3D", year: "2026", cover: "/images/pliego/intro-home-en-navegador.webp" },
  movv: { slug: "movv-bikes", client: "Movv Bikes", role: "Brand, social and website", year: "2021", cover: "/images/movv-bikes/cover.webp" },
  sacoa: { slug: "sacoa", client: "Sacoa Cashless", role: "Design and animation", year: "2024", cover: "/images/sacoa-cashless.png" },
  frenetic: { slug: "frenetic-pace", client: "Frenetic Pace", role: "Website, app and admin", year: "2026", cover: "/images/frenetic-pace/intro-home-en-navegador.webp" },
  prTool: { slug: "pr-tool", client: "PR Tool", role: "Product, UX/UI and design system", year: "2025", cover: "/images/pr-tool.png" },
  lateBloomer: { slug: "late-bloomer", client: "Late Bloomer", role: "Shopify store", year: "2026", cover: "/images/late-bloomer/intro-home-en-navegador.webp" },
} satisfies Record<string, SelectedWorkEntry>

/** Cases for companies that make physical or technical things go first. */
export const SELECTED_WORK: SelectedWorkEntry[] = CC_STUDIO_CASES_ON_HOME
  ? [...CC_STUDIO_CASES, CASES.frenetic, CASES.prTool, CASES.pliego, CASES.lateBloomer]
  : [CASES.pliego, CASES.movv, CASES.sacoa, CASES.frenetic, CASES.prTool, CASES.lateBloomer]

export const HOME_HERO = {
  eyebrow: "LIVV — Creative engineering studio, Buenos Aires",
  /** "We build what we design.", in two lines that rise one after the other. */
  titleLines: ["We build", "what we design."],
  subtitle: CC_STUDIO_CASES_ON_HOME
    ? "Websites, digital products and prototypes for companies that make ambitious things. Recent work with Boom Supersonic, Atomic Machines and Frenetic Pace."
    : "Websites, digital products and prototypes for companies that make ambitious things.",
  primary: { label: "Work with us", href: "/contact" },
  secondary: { label: "Explore our work", href: "/work" },
}

export const HOME_WORK = {
  title: "Selected work",
  subtitle: "Projects we designed and built in-house.",
  link: { label: "All projects", href: "/work" },
}

export const HOME_SERVICES = {
  title: "What we do",
  items: [
    {
      title: "Digital products",
      body: "Platforms, apps, internal tools and working prototypes, from the first sketch to production.",
      href: "/services/product-strategy-ui",
      image: "/images/service-bg-new.jpg",
      tags: ["Product strategy", "UX/UI", "Design systems", "SaaS", "Internal tools", "Prototypes"],
    },
    {
      title: "Websites",
      body: "Marketing sites and launches, designed and coded, with motion and 3D when they earn their place.",
      href: "/services/creative-engineering",
      image: "/images/service-tech-bg.jpg",
      tags: ["Next.js", "Framer", "Webflow", "Shopify", "Three.js", "Motion"],
    },
    {
      title: "Software & AI",
      body: "Custom software, agents and automations that take work off a team.",
      href: "/services/custom-software-development",
      image: "/images/infra-bg.png",
      tags: ["Custom software", "AI agents", "Automations", "Integrations", "Dashboards", "APIs"],
      more: { label: "AI integration", href: "/services/ai-integration" },
    },
    {
      title: "Motion & brand",
      body: "Product films, 3D and launch content that make an idea easy to understand.",
      href: "/services/motion-narrative",
      image: "/images/service-bg-animations.jpg",
      tags: ["Product films", "3D", "CGI", "Motion graphics", "Brand", "Launch content"],
    },
  ],
  links: [
    { label: "How we work", href: "/services" },
    { label: "For studios and agencies", href: "/agencies" },
  ],
}

export const HOME_SOFTWARE = {
  title: "Software we built",
  subtitle: "Products for specific industries, designed and engineered by the studio.",
  /** Slugs in lib/marketplace-data.ts. CMS LIVV stays on /products only. */
  slugs: ["payper", "prtool", "legalflow"],
  link: { label: "All software", href: "/products" },
}

export const HOME_JOURNAL = {
  title: "Journal",
  subtitle: "Notes on design, engineering and the things we make.",
  link: { label: "Read the journal", href: "/blog" },
}

export const HOME_MANIFESTO = {
  title: "Thinking through making.",
  body: "We are a small studio of designers and engineers in Buenos Aires. We understand an idea by making it: a prototype, a page, an object. Curiosity is a discipline here, not a mood. Not everything needs to exist. Some things should, and those are the ones we work on.",
  link: { label: "About the studio", href: "/about" },
}

export const HOME_CONTACT = {
  eyebrow: "Contact",
  title: "Something that should exist?",
  subtitle: "Tell us what you're making.",
  primary: { label: "Start a project", href: "/contact" },
  founderLabel: "Talk to the founder",
}
