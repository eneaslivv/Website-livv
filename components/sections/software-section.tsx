import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { AnimatedBorders } from "@/components/ui/animated-borders"
import { HOME_SOFTWARE } from "@/lib/home-content"
import { projects } from "@/lib/marketplace-data"

/**
 * The studio's own products, as an index: one row per product with its industry and what it
 * does. Same data as /products (lib/marketplace-data.ts), so both pages always agree.
 */
export function SoftwareSection({ id }: { id?: string }) {
  const items = HOME_SOFTWARE.slugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p))

  return (
    <section id={id} className="relative w-full text-[#2A1818]">
      <div className="max-w-7xl mx-auto py-16 md:py-28 relative z-10">
        <AnimatedBorders className="hidden md:block" />

        <div className="mx-6 md:mx-12 border-t border-dashed border-[#B8B1A4]/60" />

        <div className="pt-14 md:pt-24 mb-10 md:mb-14 px-6 md:px-24 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="section-heading text-gradient-gold">{HOME_SOFTWARE.title}</h2>
          <p className="max-w-md text-sm md:text-base text-[#5A3E3E]/80 leading-relaxed font-light md:text-right md:pb-2">
            {HOME_SOFTWARE.subtitle}
          </p>
        </div>

        <ul className="mx-6 md:mx-24 border-t border-[#B8B1A4]/50">
          {items.map((product) => (
            <li key={product.slug} className="border-b border-[#B8B1A4]/50">
              <Link
                href={`/products/${product.slug}`}
                className="group grid grid-cols-[1fr_auto] md:grid-cols-[minmax(0,3fr)_minmax(0,3fr)_minmax(0,5fr)_auto] items-baseline gap-x-6 gap-y-1 py-6 md:py-8"
              >
                <span className="text-2xl md:text-3xl font-light tracking-tight text-[#1a1a1a]">{product.title}</span>
                <span className="order-3 md:order-none col-span-2 md:col-span-1 text-[11px] uppercase tracking-[0.2em] text-[#5A3E3E]/80">
                  {product.category}
                </span>
                <span className="order-4 md:order-none col-span-2 md:col-span-1 text-sm md:text-base font-light leading-relaxed text-[#5A3E3E]/90">
                  {product.outcome}
                </span>
                <ArrowUpRight
                  className="order-2 md:order-none w-5 h-5 text-[#1a1a1a]/40 transition-all duration-300 group-hover:text-[#C4A35A] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 md:mt-16 px-6 md:px-12 flex justify-center">
          <Link
            href={HOME_SOFTWARE.link.href}
            className="group inline-flex items-center gap-2 text-sm font-medium tracking-wide text-[#1a1a1a] border-b border-[#1a1a1a]/30 pb-1 hover:border-[#C4A35A] transition-colors duration-300"
          >
            {HOME_SOFTWARE.link.label}
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
