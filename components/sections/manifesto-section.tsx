import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AnimatedBorders } from "@/components/ui/animated-borders"
import { HOME_MANIFESTO } from "@/lib/home-content"

/** The one manifesto of the page: large text, said once, after the proof and the offer. */
export function ManifestoSection({ id }: { id?: string }) {
  return (
    <section id={id} className="relative w-full text-[#2A1818]">
      <div className="max-w-7xl mx-auto py-16 md:py-28 relative z-10">
        <AnimatedBorders className="hidden md:block" />

        <div className="mx-6 md:mx-12 border-t border-dashed border-[#B8B1A4]/60" />

        <div className="pt-14 md:pt-24 px-6 md:px-24">
          <h2 className="section-heading text-gradient-gold">{HOME_MANIFESTO.title}</h2>
          <p className="mt-8 md:mt-12 max-w-4xl text-2xl md:text-[40px] leading-[1.25] md:leading-[1.2] font-light tracking-[-0.02em] text-[#1a1a1a] text-pretty">
            {HOME_MANIFESTO.body}
          </p>
          <Link
            href={HOME_MANIFESTO.link.href}
            className="group mt-10 md:mt-14 inline-flex items-center gap-2 text-sm font-medium tracking-wide text-[#1a1a1a] border-b border-[#1a1a1a]/30 pb-1 hover:border-[#C4A35A] transition-colors duration-300"
          >
            {HOME_MANIFESTO.link.label}
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
