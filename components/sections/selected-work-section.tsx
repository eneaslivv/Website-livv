import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AnimatedBorders } from "@/components/ui/animated-borders"
import { HOME_WORK } from "@/lib/home-content"

/** A "Selected work" card, resolved on the server (app/page.tsx). */
export interface SelectedWorkCard {
  slug: string
  client: string
  role: string
  year: string
  cover: string
}

/**
 * Six curated cases, each one as Client · What we did · Year. The list and the wording live in
 * lib/home-content.ts; the server fills in the live year and cover from the CMS.
 */
export function SelectedWorkSection({ id, cards }: { id?: string; cards: SelectedWorkCard[] }) {
  if (!cards.length) return null

  return (
    <section id={id} className="relative w-full text-[#2A1818]">
      <div className="max-w-7xl mx-auto py-16 md:py-28 relative z-10">
        <AnimatedBorders className="hidden md:block" />

        <div className="mx-6 md:mx-12 border-t border-dashed border-[#B8B1A4]/60" />

        <div className="pt-14 md:pt-24 mb-10 md:mb-14 px-6 md:px-24 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="section-heading text-gradient-gold">{HOME_WORK.title}</h2>
          <p className="max-w-md text-sm md:text-base text-[#5A3E3E]/80 leading-relaxed font-light md:text-right md:pb-2">
            {HOME_WORK.subtitle}
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10 md:gap-y-14 px-6 md:px-12">
          {cards.map((card) => (
            <li key={card.slug}>
              <Link href={`/projects/${card.slug}`} className="group block">
                <div className="relative w-full aspect-[3/2] overflow-hidden rounded-[10px] bg-[#1a1a1a] border border-[#1a1a1a]/10">
                  <Image
                    src={card.cover}
                    alt={`${card.client}: ${card.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-6 border-b border-[#B8B1A4]/50 pb-4 transition-colors duration-300 group-hover:border-[#C4A35A]">
                  <div className="min-w-0">
                    <h3 className="text-lg md:text-xl font-light tracking-tight text-[#1a1a1a]">{card.client}</h3>
                    <p className="mt-1 text-[13px] md:text-sm font-light text-[#5A3E3E]/80">{card.role}</p>
                  </div>
                  <span className="shrink-0 text-[13px] font-light tabular-nums text-[#5A3E3E]/80">{card.year}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 md:mt-16 px-6 md:px-12 flex justify-center">
          <Link
            href={HOME_WORK.link.href}
            className="group inline-flex items-center gap-2 text-sm font-medium tracking-wide text-[#1a1a1a] border-b border-[#1a1a1a]/30 pb-1 hover:border-[#C4A35A] transition-colors duration-300"
          >
            {HOME_WORK.link.label}
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
