"use client"

import { useEffect } from "react"
import dynamic from "next/dynamic"
import { HeroSection } from "@/components/sections/hero-section"
import { SiteFrame } from "@/components/layout/site-frame"
import { SelectedWorkSection, type SelectedWorkCard } from "@/components/sections/selected-work-section"
import { SoftwareSection } from "@/components/sections/software-section"
import { JournalSection } from "@/components/sections/journal-section"
import { ManifestoSection } from "@/components/sections/manifesto-section"
import type { BlogCardPost } from "@/lib/blog/utils"

const ClientLogoSlider = dynamic(() => import("@/components/sections/client-logo-slider").then((mod) => mod.ClientLogoSlider))
const ServicesSection = dynamic(() => import("@/components/sections/services-section").then((mod) => mod.ServicesSection))
const FooterSection = dynamic(() => import("@/components/sections/footer-section").then((mod) => mod.FooterSection))

/**
 * The home in the order of the brand strategy: what LIVV is (hero), the proof (clients and
 * selected work), the offer (services and software), the attitude (journal and manifesto) and
 * contact. Labs, Objects and gatherings join when they meet their threshold.
 */
export function HomeShell({ selectedWork, journalPosts }: { selectedWork: SelectedWorkCard[]; journalPosts: BlogCardPost[] }) {
  // The intro panel waits for this mark. The server HTML of the home is painted first,
  // but React can throw it away before hydrating it (a provider above the boundary
  // changes while the section chunks are still loading) and render it again behind
  // the paper loader. An effect only runs on the tree that stays, so once it runs
  // what is on screen is final and the panel can lift without uncovering a flash.
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute("data-home-live", "")
    return () => root.removeAttribute("data-home-live")
  }, [])

  return (
    <>
      <HeroSection />
      <SiteFrame>
      <ClientLogoSlider />
      <SelectedWorkSection id="work" cards={selectedWork} />
      <ServicesSection id="services" />
      <SoftwareSection id="software" />
      <JournalSection id="journal" posts={journalPosts} />
      <ManifestoSection id="about" />
      <FooterSection id="contact" />
      </SiteFrame>
    </>
  )
}
