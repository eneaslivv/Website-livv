"use client"

import dynamic from "next/dynamic"
import { CSSProperties, useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/layout/navbar"
import { TrustBadges } from "@/components/ui/trust-badges"
import { trackCTAClick } from "@/lib/analytics"
import { HOME_HERO } from "@/lib/home-content"
import { REVEAL_EVENT, coverIsUp } from "@/lib/page-cover"
import { useIsMobile } from "@/hooks/use-mobile"

// Vercel Speed Insights showed the home `/` route scoring 31/100 on mobile
// (LCP 6.99s, INP 1,168ms). The three WebGL shaders below are the main
// culprit: @paper-design/shaders compiles fragment programs and runs them
// per-frame, which is expensive on mid-tier mobile GPUs and adds ~200 KB
// to the JS bundle once dynamic imports resolve. The shaders are
// decorative (overlay layer at opacity 0.7 over the hero image), so the
// page reads fine without them on mobile. Gated by useIsMobile below.
const Shader = dynamic(() => import("shaders/react").then((mod) => mod.Shader), { ssr: false })
const Swirl = dynamic(() => import("shaders/react").then((mod) => mod.Swirl), { ssr: false })
const ChromaFlow = dynamic(() => import("shaders/react").then((mod) => mod.ChromaFlow), { ssr: false })

export function HeroSection() {
  // Two moments, not one. `isLoaded` is the hero's background (image, vignette,
  // shader): it fades in at once, so it is already there behind the intro or the
  // page curtain. `textIn` is everything you read (navbar, headline, copy,
  // buttons, badges): it waits for the cover to lift, so the headline rises as
  // the panel uncovers it instead of animating out of sight.
  const [isLoaded, setIsLoaded] = useState(false)
  const [textIn, setTextIn] = useState(false)
  const shaderContainerRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()
  const frameRef = useRef<HTMLDivElement>(null)
  const frameVars: CSSProperties & Record<string, string | number> = {
    WebkitMaskImage: "radial-gradient(white, black)",
    "--mx": 0,
    "--my": 0,
    "--rotate": "0deg",
    "--scale": "1.1",
  }

  useEffect(() => {
    // Force loaded state immediately to prevent white screen
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    // With nothing covering the page, the text is in right away (never a blank
    // hero). Otherwise it waits for REVEAL_EVENT; the timeout is only a net in
    // case the event never comes.
    if (!coverIsUp()) {
      setTextIn(true)
      return
    }
    const reveal = () => setTextIn(true)
    window.addEventListener(REVEAL_EVENT, reveal, { once: true })
    const net = window.setTimeout(reveal, 6500)
    return () => {
      window.removeEventListener(REVEAL_EVENT, reveal)
      window.clearTimeout(net)
    }
  }, [])

  useEffect(() => {
    let animationFrame: number
    let time = 0
    let isVisible = true

    const observer = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting },
      { threshold: 0 }
    )

    if (frameRef.current) {
      observer.observe(frameRef.current)
    }

    const animate = () => {
      if (isVisible) {
        time += 0.01
        if (frameRef.current) {
          const waveRotate = Math.sin(time * 0.3) * 0.8
          const waveScale = 1.1 + Math.sin(time * 0.5) * 0.025

          frameRef.current.style.setProperty("--rotate", `${waveRotate}deg`)
          frameRef.current.style.setProperty("--scale", waveScale.toString())
        }
      }
      animationFrame = requestAnimationFrame(animate)
    }
    animationFrame = requestAnimationFrame(animate)
    return () => {
      cancelAnimationFrame(animationFrame)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (frameRef.current) {
        const rect = frameRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5

        frameRef.current.style.setProperty("--mx", x.toString())
        frameRef.current.style.setProperty("--my", y.toString())
      }
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <>
      <Navbar isLoaded={textIn} />

      <section id="home" className="h-auto w-full p-4 sm:p-6 pt-2 pb-4 md:pb-8 flex items-start justify-center">
        {/* At least 80vh, and taller when the content needs it. A fixed 80vh clipped the buttons in
            short windows: a 1920×1080 laptop at 150% leaves the page about 530px, and the buttons
            needed 650px. The top padding below shrinks with the window height for the same reason. */}
        <div
          ref={frameRef}
          className="relative w-full min-h-[80vh] max-w-[1800px] rounded-[2.5rem] overflow-hidden bg-white shadow-sm isolate transform-gpu"
          style={frameVars}
        >
          <div className="absolute inset-x-0 top-0 h-24 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-white/90 to-transparent" />
          </div>
          <div className="absolute inset-0 z-50 rounded-[2.5rem] border-[3px] border-[#1a1a1a] pointer-events-none" />

          <div
            className={`absolute inset-[-60px] z-0 transition-opacity duration-[1.5s] ease-out transform-gpu ${isLoaded ? "opacity-100" : "opacity-0"}`}
            style={{
              transform: `
                translate3d(calc(var(--mx) * 50px), calc(var(--my) * 50px), 0) 
                rotate(var(--rotate)) 
                scale(var(--scale))
              `,
              willChange: "transform"
            }}
          >
            <Image
              src="/images/gemini-generated-image-ndf416ndf416ndf4.webp"
              alt="Background"
              fill
              priority
              fetchPriority="high"
              className="object-cover"
              sizes="100vw"
              quality={75}
            />
          </div>

          <div
            className={`absolute inset-0 z-[2] pointer-events-none transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}
            style={{
              background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.15) 100%)",
              transitionDelay: "300ms"
            }}
          />

          <div className="absolute inset-0 z-[3] bg-black/35 md:bg-black/10 pointer-events-none" />

          {/* WebGL shader overlay. Skipped entirely on mobile (<768px)
              because the per-frame fragment-shader cost on mid-tier
              mobile GPUs was the dominant cause of the route's 31/100
              mobile Real Experience Score in Vercel Speed Insights
              (LCP 6.99s -> blocked on GPU work + shader bundle parse).
              The Image + gradient layers above still render, so the
              hero looks intentional on mobile, just without the
              animated color overlay. */}
          {!isMobile && (
            <div
              ref={shaderContainerRef}
              className={`absolute inset-0 z-[1] pointer-events-none transition-opacity duration-1000 ${isLoaded ? "opacity-70" : "opacity-0"}`}
              style={{ contain: "strict", mixBlendMode: "overlay" }}
            >
              <Shader className="h-full w-full">
                <Swirl
                  colorA="#769268"
                  colorB="#E8BC59"
                  speed={1.0}
                  detail={1.5}
                  blend={70}
                  coarseX={60}
                  coarseY={60}
                  mediumX={50}
                  mediumY={50}
                  fineX={40}
                  fineY={40}
                />
                <ChromaFlow
                  baseColor="#FFFFFF"
                  upColor="#6DBEDC"
                  downColor="#FFFFFF"
                  leftColor="#769268"
                  rightColor="#E8BC59"
                  intensity={1.4}
                  radius={3.0}
                  momentum={35}
                  maskType="alpha"
                  opacity={0.98}
                />
              </Shader>
            </div>
          )}

          <div className="relative z-10 flex flex-col items-center justify-start text-center px-4 pt-32 pb-12 md:pt-[clamp(6rem,22vh,10rem)] md:pb-16">
            <p
              className={`mb-6 text-[11px] md:text-xs uppercase tracking-[0.25em] text-white/85 font-medium transition-all duration-800 ${textIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
              style={{ transitionDelay: "100ms" }}
            >
              {HOME_HERO.eyebrow}
            </p>

            <h1 data-own-reveal className="text-4xl md:text-6xl lg:text-7xl leading-[1.05] md:leading-none font-light tracking-[-0.06em] max-w-4xl mx-auto text-gray-100 flex flex-col items-center">
              {HOME_HERO.titleLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <span
                    className={`block text-white transition-all duration-1000 ease-[cubic-bezier(0.2,0.65,0.3,0.9)] ${textIn ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-full blur-lg"}`}
                    style={{ transitionDelay: `${200 + i * 150}ms` }}
                  >
                    {/* The trailing space keeps the lines apart when the heading is read as one string. */}
                    {i < HOME_HERO.titleLines.length - 1 ? `${line} ` : line}
                  </span>
                </span>
              ))}
            </h1>

            <p
              className={`mt-8 text-sm md:text-base text-white max-w-xl mx-auto font-light leading-relaxed transition-all duration-800 ${textIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
              style={{ transitionDelay: "500ms" }}
            >
              {HOME_HERO.subtitle}
            </p>

            <div
              className={`mt-10 flex flex-wrap justify-center gap-3 transition-all duration-800 ${textIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
              style={{ transitionDelay: "500ms" }}
            >
              <Link
                href={HOME_HERO.primary.href}
                onClick={() => trackCTAClick("work_with_us", "hero")}
                className="group px-6 py-2.5 rounded-full bg-white text-[#1a1a1a] text-sm font-medium tracking-wide hover:bg-white/90 transition-all duration-300 flex items-center gap-2"
              >
                {HOME_HERO.primary.label}
                <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href={HOME_HERO.secondary.href}
                onClick={() => trackCTAClick("explore_our_work", "hero")}
                className="px-6 py-2.5 rounded-full bg-transparent text-white text-sm font-medium tracking-wide border border-white/30 hover:bg-white/10 hover:border-white/50 transition-all duration-300"
              >
                {HOME_HERO.secondary.label}
              </Link>
            </div>

            {/* GoodFirms and DesignRush */}
            <div
              className={`mt-14 transition-all duration-1000 ${textIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              style={{ transitionDelay: "700ms" }}
            >
              <TrustBadges tone="dark" goodfirmsSize={140} sealHeight={88} className="justify-center" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
