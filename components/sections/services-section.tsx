"use client"

import { useRef, useEffect, useState } from "react"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { AnimatedBorders } from "@/components/ui/animated-borders"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { HOME_SERVICES } from "@/lib/home-content"

/**
 * "What we do": four services, each card linking to a service page that already exists.
 * Copy and links live in lib/home-content.ts. "Creative engineering" is no longer a card: it is
 * what the studio is, and its page stays behind the Websites card.
 */
export function ServicesSection({ id }: { id?: string }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id={id} ref={sectionRef} className="relative w-full">
      <div className={`relative z-10 transition-all duration-1000 transform motion-reduce:transition-none ${isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}`}>
        <div className="max-w-7xl mx-auto py-16 md:py-28 relative">
          <AnimatedBorders className="hidden md:block" />

          <div className="mx-6 md:mx-12 border-t border-dashed border-[#B8B1A4]/60" />

          <div className="pt-14 md:pt-24 mb-10 md:mb-14 px-6 md:px-24">
            <h2 className="section-heading text-gradient-gold">{HOME_SERVICES.title}</h2>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 mb-12 md:mb-16 px-6 md:px-12">
            {HOME_SERVICES.items.map((service, index) => (
              <div
                key={service.href}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative flex flex-col h-[460px] lg:h-[540px] overflow-hidden rounded-[10px] transition-transform duration-500 hover:-translate-y-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {/* The whole card opens the service page. A second link (AI integration)
                    sits above this layer, so there are never nested anchors. */}
                <Link href={service.href} className="absolute inset-0 z-30 rounded-[10px]" aria-label={service.title} />

                {/* Image Area */}
                {/* Same image height on every card, so the titles line up across the row. */}
                <div className="relative w-full flex-none h-[240px] lg:h-[310px]">
                  <img
                    src={service.image}
                    className="absolute inset-0 w-full h-full object-cover scale-[1.15] transition-transform duration-700 group-hover:scale-[1.25] motion-reduce:transition-none"
                    alt=""
                    loading="lazy"
                  />

                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black">
                      <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Badge Marquee - Appears on hover */}
                  <div className="absolute bottom-10 left-0 w-full overflow-hidden z-20 pointer-events-none" aria-hidden="true">
                    <AnimatePresence>
                      {hoveredIndex === index && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="flex whitespace-nowrap gap-4 px-4 will-change-transform"
                        >
                          <motion.div
                            className="flex whitespace-nowrap gap-3"
                            animate={{ x: [0, "-50%"] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            style={{ width: "max-content" }}
                          >
                            {[...service.tags, ...service.tags].map((tag, i) => (
                              <div
                                key={i}
                                className="px-4 py-2 rounded-full bg-white/95 backdrop-blur-md border border-dashed border-black/20 text-[10px] font-semibold text-black uppercase tracking-[0.2em] flex items-center shadow-sm"
                              >
                                {tag}
                              </div>
                            ))}
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Content Area */}
                <div className="bg-[#2C1A1A] p-5 text-white flex-1 flex flex-col justify-between relative">
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C4A35A] to-transparent opacity-60" />

                  <div className="mt-2">
                    <h3 className="text-2xl font-light leading-tight mb-3 tracking-tight text-[#EDE5D8]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-white/75 font-light leading-relaxed">
                      {service.body}
                    </p>
                  </div>

                  {"more" in service && service.more && (
                    <Link
                      href={service.more.href}
                      className="relative z-40 mt-4 self-start inline-flex items-center gap-1.5 text-[12px] font-medium tracking-wide text-[#C4A35A] hover:text-[#EDE5D8] transition-colors duration-300"
                    >
                      {service.more.label}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 px-6">
            {HOME_SERVICES.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group inline-flex items-center gap-2 text-sm font-medium tracking-wide text-[#1a1a1a] border-b border-[#1a1a1a]/30 pb-1 hover:border-[#C4A35A] transition-colors duration-300"
              >
                {link.label}
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
