import type { Metadata } from "next"
import { HomeShell } from "@/components/home-shell"
import type { SelectedWorkCard } from "@/components/sections/selected-work-section"
import { getAllPosts, toBlogCardPost } from "@/lib/blog/utils"
import { isVideoCoverUrl, pickDisplayCover } from "@/lib/default-project-blocks"
import { SELECTED_WORK } from "@/lib/home-content"
import { fetchPublicRpc } from "@/lib/supabase/public-rest"
import type { PortfolioItem } from "@/types/livv-os"

// The homepage owns the site-root canonical. It used to live on the root
// layout, where Next.js inherited it into every page that did not declare
// its own — making those pages self-canonicalize to "/".
//
// No es-AR alternate: /software-a-medida is a page of its own, not a
// translation of the home, and it does not point back here.
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

// Selected work reads the CMS on the server: the cards are in the HTML from the
// first paint, and the page refreshes from the CMS at most once an hour.
export const revalidate = 3600

/**
 * The curated cases (lib/home-content.ts) with their live year and cover. A case
 * the CMS no longer publishes is left out, so the home never links to a 404. If
 * the CMS can't be reached at all, the curated values are used as they are.
 */
async function getSelectedWork(): Promise<SelectedWorkCard[]> {
  const items = await fetchPublicRpc<PortfolioItem>("get_public_portfolio_items")
  if (!items.length) return SELECTED_WORK

  return SELECTED_WORK.flatMap((entry) => {
    const item = items.find((i) => i.slug === entry.slug && i.published !== false)
    if (!item) return []
    const cover = pickDisplayCover(item)
    return [{
      ...entry,
      year: item.year || entry.year,
      // The cards are stills: a video cover keeps the curated image.
      cover: cover && !isVideoCoverUrl(cover) ? cover : entry.cover,
    }]
  })
}

export default async function Home() {
  const selectedWork = await getSelectedWork()
  const journalPosts = getAllPosts().slice(0, 3).map(toBlogCardPost)

  return (
    <div className="min-h-screen w-full bg-[#FFFFFF] cursor-none overflow-x-hidden">
      <HomeShell selectedWork={selectedWork} journalPosts={journalPosts} />
    </div>
  )
}
