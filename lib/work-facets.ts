/**
 * Discipline and industry of every published case, for the filters and the list
 * view on /work. Discipline is only what the case says LIVV did (its role,
 * services or "Our role" lines); industry is the client's own business.
 *
 * Cases that are not here still show on /work, under "All", with no tags. When
 * a case is published, add its line here.
 */

export const DISCIPLINES = ["Websites", "Digital products", "Software & AI", "Brand", "Motion & 3D"] as const
export type Discipline = (typeof DISCIPLINES)[number]

export interface WorkFacet {
    discipline: Discipline[]
    industry: string
}

export const WORK_FACETS: Record<string, WorkFacet> = {
    "atomic-machines": { discipline: ["Websites", "Motion & 3D"], industry: "Aerospace & manufacturing" },
    "azqira": { discipline: ["Websites"], industry: "Finance" },
    "boken": { discipline: ["Websites", "Motion & 3D"], industry: "Retail & e-commerce" },
    "boom-supersonic": { discipline: ["Websites", "Motion & 3D"], industry: "Aerospace & manufacturing" },
    "case-study-boca-de-agua": { discipline: ["Websites"], industry: "Hospitality & leisure" },
    "case-study-minu": { discipline: ["Websites"], industry: "Finance" },
    "case-study-modernvivo": { discipline: ["Websites"], industry: "Science & research" },
    "esencia-lujan": { discipline: ["Brand"], industry: "Real estate & home" },
    "foco": { discipline: ["Websites", "Brand", "Motion & 3D"], industry: "Food & beverage" },
    "frenetic-pace": { discipline: ["Websites", "Digital products", "Software & AI"], industry: "Sports & media" },
    "hit-after-office": { discipline: ["Brand"], industry: "Culture & events" },
    "kru": { discipline: ["Websites", "Software & AI", "Brand"], industry: "Food & beverage" },
    "late-bloomer": { discipline: ["Websites"], industry: "Retail & e-commerce" },
    "livv-web": { discipline: ["Websites", "Brand", "Motion & 3D"], industry: "Studio (LIVV itself)" },
    "movv-bikes": { discipline: ["Websites", "Brand"], industry: "Mobility" },
    "mutax-mk": { discipline: ["Websites"], industry: "Professional services" },
    "nativva": { discipline: ["Websites", "Brand"], industry: "Real estate & home" },
    "novos": { discipline: ["Websites"], industry: "Retail & e-commerce" },
    "pirana-blinblin": { discipline: ["Brand"], industry: "Culture & events" },
    "pliego": { discipline: ["Websites", "Digital products", "Brand", "Motion & 3D"], industry: "Studio (LIVV itself)" },
    "pr-tool": { discipline: ["Digital products"], industry: "Software & SaaS" },
    "quintflow": { discipline: ["Websites"], industry: "Professional services" },
    "sacoa": { discipline: ["Websites", "Motion & 3D"], industry: "Hospitality & leisure" },
    "sunnyside": { discipline: ["Websites"], industry: "Professional services" },
    "twin-oceans": { discipline: ["Websites", "Brand"], industry: "Science & research" },
    "vario-finance": { discipline: ["Digital products"], industry: "Finance" },
    "we-make-footballers": { discipline: ["Websites", "Motion & 3D"], industry: "Sports & media" },
    "wortise": { discipline: ["Websites", "Digital products"], industry: "Software & SaaS" },
}

export const facetFor = (slug: string | null | undefined): WorkFacet | undefined =>
    slug ? WORK_FACETS[slug] : undefined

/** The industries in use, in the order they first appear above. */
export const INDUSTRIES: string[] = Array.from(new Set(Object.values(WORK_FACETS).map((f) => f.industry)))
