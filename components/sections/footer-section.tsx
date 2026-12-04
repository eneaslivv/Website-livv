"use client"

import { useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useScroll, useTransform, useSpring, motion } from "framer-motion"
import { Instagram, Linkedin, Github, ArrowUpRight, ArrowRight } from "lucide-react"
import { trackChatOpen, trackContactClick, trackCTAClick } from "@/lib/analytics"
import { AnimatedBorders } from "@/components/ui/animated-borders"
import { TrustBadges } from "@/components/ui/trust-badges"
import { FOUNDER_WHATSAPP_URL } from "@/lib/founder-contact"
import { HOME_CONTACT } from "@/lib/home-content"
import { SITE_MAP } from "@/lib/site-map"

const GRAIN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

export function FooterSection({ id }: { id?: string }) {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"]
    })

    // Load Contra embed script
    useEffect(() => {
        const scriptId = "contra-sdk-script"
        if (!document.getElementById(scriptId)) {
            const script = document.createElement("script")
            script.id = scriptId
            script.src = "https://contra.com/static/embed/sdk.js"
            script.async = true
            script.charset = "utf-8"
            document.body.appendChild(script)
        }
    }, [])

    const rawY = useTransform(scrollYProgress, [0.4, 1], [300, 0])
    const rawOpacity = useTransform(scrollYProgress, [0.6, 1], [0, 1])

    const springConfig = { stiffness: 60, damping: 20, mass: 1 }
    const y = useSpring(rawY, springConfig)
    const opacity = useSpring(rawOpacity, springConfig)

    return (
        <section id={id} ref={containerRef} className="relative w-full min-h-[80vh] flex flex-col justify-between overflow-hidden pb-0">

            {/* Full Height Vertical Lines - Moved to Root for continuous visibility */}
            <div className="absolute inset-0 w-full max-w-7xl mx-auto px-6 md:px-12 pointer-events-none z-0">
                <AnimatedBorders className="hidden md:block" />
            </div>

            {/* Top Header Content - Replaced with Merged Contact Info & Meta */}
            <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-12 md:pt-24 relative z-30 flex flex-col justify-between h-full">

                {/* Main Contact Area, in three pieces: A title, B contact, C Contra + seals.
                    The markup follows the phone order, so the studio email comes before a
                    third-party button. From lg they sit as before: A and C on the left, B on
                    the right across both rows; the 1fr row takes B's extra height, so C stays
                    right under the title. */}
                <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[auto_1fr] gap-10 sm:gap-16 lg:gap-x-24 lg:gap-y-0 mb-12 md:mb-32">
                    {/* A · Title */}
                    <div className="pl-0 lg:pl-[10%] lg:col-start-1 lg:row-start-1">
                        {/* Copper on cream fails AA for text, so the eyebrow is set in the dark brown. */}
                        <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-[#5A3E3E] font-medium mb-4">
                            {HOME_CONTACT.eyebrow}
                        </span>
                        <h2 className="section-heading text-gradient-gold mb-0">
                            {HOME_CONTACT.title}
                        </h2>
                        <p className="mt-4 text-xl md:text-2xl font-light text-[#1a1a1a] leading-relaxed max-w-md">
                            {HOME_CONTACT.subtitle}
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href={HOME_CONTACT.primary.href}
                                onClick={() => trackCTAClick("start_a_project", "footer")}
                                className="group inline-flex items-center gap-2 rounded-full bg-[#1a1a1a] px-6 py-3 text-sm font-medium tracking-wide text-white hover:bg-[#2C1A1A] transition-colors duration-300"
                            >
                                {HOME_CONTACT.primary.label}
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                            </Link>
                            <a
                                href={FOUNDER_WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackChatOpen("whatsapp", { widget_location: "footer" })}
                                aria-label={`${HOME_CONTACT.founderLabel} on WhatsApp (opens in a new tab)`}
                                className="group inline-flex items-center gap-2 rounded-full border border-[#1a1a1a]/25 px-6 py-3 text-sm font-medium tracking-wide text-[#1a1a1a] hover:border-[#1a1a1a] transition-colors duration-300"
                            >
                                {HOME_CONTACT.founderLabel}
                                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                            </a>
                        </div>
                    </div>

                    {/* B · Contact Info */}
                    <div className="pr-0 lg:pr-[10%] pt-0 lg:pt-12 lg:col-start-2 lg:row-start-1 lg:row-span-2">
                        <div className="space-y-8 md:space-y-12">
                            <div>
                                <a
                                    href="mailto:hola@livv.systems"
                                    onClick={() => trackContactClick("email", "footer")}
                                    className="group inline-flex items-center gap-2 text-2xl md:text-4xl font-light text-[#1a1a1a] hover:text-[#C4A35A] transition-colors duration-300"
                                >
                                    hola@livv.systems
                                    <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                                </a>
                            </div>

                            <div className="flex gap-8 pt-0 md:pt-8">
                                <div className="space-y-4">
                                    <h4 className="text-xs uppercase tracking-widest text-[#1a1a1a]/40">Socials</h4>
                                    <div className="flex gap-4">
                                        <a href="https://www.instagram.com/livv.creativv/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-[#1a1a1a]/10 flex items-center justify-center text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white transition-all duration-300 group">
                                            <Instagram className="w-4 h-4" />
                                        </a>
                                        <a href="https://www.youtube.com/@livvagency5936" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-[#1a1a1a]/10 flex items-center justify-center text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white transition-all duration-300 group">
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
                                        </a>
                                        <a href="https://www.linkedin.com/company/39648193/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-[#1a1a1a]/10 flex items-center justify-center text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white transition-all duration-300 group">
                                            <Linkedin className="w-4 h-4" />
                                        </a>
                                        <a href="https://github.com/livvstudio" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-[#1a1a1a]/10 flex items-center justify-center text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white transition-all duration-300 group">
                                            <Github className="w-4 h-4" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* C · Contra + seals */}
                    <div className="pl-0 lg:pl-[10%] lg:col-start-1 lg:row-start-2 lg:self-start">
                        <div className="lg:mt-8 flex flex-col gap-4">
                            <div
                                className="contra-hire-me-button"
                                data-analyticsuserid="451cfc1e-e897-46ed-a701-9dd0533e7ec6"
                                data-theme="dark"
                                data-username="eneas_aldabe"
                            />
                            <TrustBadges tone="light" goodfirmsSize={150} sealHeight={96} />
                        </div>
                    </div>
                </div>


                {/* Site map: the menu keeps five entries, so every other page is linked from here. */}
                <nav aria-label="Site map" className="grid grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_2fr] gap-x-8 gap-y-10 pt-10 pb-12 md:px-6 border-t border-[#E8E4DC]">
                    {SITE_MAP.map((group) => (
                        <div key={group.title} lang={group.lang} className={group.lang ? "col-span-2 lg:col-span-1" : undefined}>
                            <h3 className="text-[10px] uppercase tracking-widest text-[#1a1a1a]/60 mb-4">{group.title}</h3>
                            <ul className={group.links.length > 8 ? "sm:columns-2 gap-x-8" : undefined}>
                                {group.links.map((link) => (
                                    <li key={link.href} className="break-inside-avoid">
                                        <Link href={link.href} className="inline-block py-1 text-[13px] font-light text-[#1a1a1a]/80 hover:text-[#1a1a1a] transition-colors duration-200">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>

                {/* Bottom Meta Bar */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 text-[10px] uppercase tracking-widest text-[#1a1a1a]/60 pb-12 pt-8 md:px-6 w-full border-t border-[#E8E4DC]">
                    {/* Static pages bake the year in at build time; around New Year the browser may disagree. */}
                    <span suppressHydrationWarning>© {new Date().getFullYear()} LIVV · Creative engineering studio, Buenos Aires</span>
                    <span className="hidden md:inline">Current Status: Online</span>
                </div>
            </div>

            {/* Gradient Visual - Parallax Effect */}
            <div className="relative w-full flex-1 flex items-end justify-center z-10 overflow-visible">
                <motion.div
                    style={{ y, opacity }}
                    className="w-full relative flex flex-col items-end"
                >
                    {/* Stepped gradient in the brand palette (scripts/build-footer-gradient.mjs) */}
                    <div className="relative w-full h-auto flex items-end justify-center">
                        <Image
                            src="/images/footer-gradient.webp"
                            alt=""
                            width={1600}
                            height={666}
                            sizes="100vw"
                            loading="lazy"
                            aria-hidden="true"
                            className="w-full h-auto object-cover object-bottom"
                        />
                        {/* Grain, only where the gradient has colour */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-50 mix-blend-overlay"
                            style={{
                                backgroundImage: GRAIN,
                                maskImage: "url(/images/footer-gradient.webp)",
                                WebkitMaskImage: "url(/images/footer-gradient.webp)",
                                maskSize: "100% 100%",
                                WebkitMaskSize: "100% 100%",
                            }}
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
