import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AnimatedBorders } from "@/components/ui/animated-borders"
import { BlogCard } from "@/components/blog/BlogCard"
import type { BlogCardPost } from "@/lib/blog/utils"
import { HOME_JOURNAL } from "@/lib/home-content"

/**
 * The three latest Journal entries. The posts arrive as card-sized props from the server
 * (app/page.tsx), so no article body ends up in the home's client bundle.
 */
export function JournalSection({ id, posts }: { id?: string; posts: BlogCardPost[] }) {
  if (!posts.length) return null

  return (
    <section id={id} className="relative w-full text-[#2A1818]">
      <div className="max-w-7xl mx-auto py-16 md:py-28 relative z-10">
        <AnimatedBorders className="hidden md:block" />

        <div className="mx-6 md:mx-12 border-t border-dashed border-[#B8B1A4]/60" />

        <div className="pt-14 md:pt-24 mb-10 md:mb-14 px-6 md:px-24 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="section-heading text-gradient-gold">{HOME_JOURNAL.title}</h2>
          <p className="max-w-md text-sm md:text-base text-[#5A3E3E]/80 leading-relaxed font-light md:text-right md:pb-2">
            {HOME_JOURNAL.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 px-6 md:px-12">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="mt-12 md:mt-16 px-6 md:px-12 flex justify-center">
          <Link
            href={HOME_JOURNAL.link.href}
            className="group inline-flex items-center gap-2 text-sm font-medium tracking-wide text-[#1a1a1a] border-b border-[#1a1a1a]/30 pb-1 hover:border-[#C4A35A] transition-colors duration-300"
          >
            {HOME_JOURNAL.link.label}
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
