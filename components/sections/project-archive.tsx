"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ChevronDown, LayoutGrid, List, Search, X } from "lucide-react"
import { useReducedMotion } from "framer-motion"
import { usePortfolioItems } from "@/hooks/usePublicData"
import type { PortfolioItem } from "@/types/livv-os"
import { trackPortfolioItemClick } from "@/lib/analytics"
import { pickDisplayCover, pickPosterCover, isVideoCoverUrl } from "@/lib/default-project-blocks"
import { DISCIPLINES, facetFor, type Discipline } from "@/lib/work-facets"
import styles from "./project-archive.module.css"

type ArchiveProject = PortfolioItem & { _is_draft?: boolean }
const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
const projectName = (title: string) => title.replace(/^case study\s*[—–:-]\s*/i, "")
/**
 * Featured on this page only. `featured` in the CMS also puts a project on the
 * home grid; these lead the archive without showing up there.
 */
const FEATURED_ON_WORK = new Set(["pirana-blinblin", "hit-after-office"])
const isFeatured = (project: ArchiveProject) => Boolean(project.featured) || FEATURED_ON_WORK.has(project.slug ?? "")
// Featured first, video covers ahead of stills; the sort is stable, so the CMS display_order holds inside each group.
const priority = (project: ArchiveProject) => (isFeatured(project) ? 0 : 2) + (isVideoCoverUrl(pickDisplayCover(project)) ? 0 : 1)

function VideoPreview({ src }: { src: string }) {
    const [playing, setPlaying] = useState(false)
    const [failed, setFailed] = useState(false)

    if (failed) return null

    return (
        <video src={src} autoPlay muted loop playsInline preload="none" aria-hidden="true"
            className={`${styles.image} ${styles.video}`}
            style={{ opacity: playing ? 1 : 0 }}
            onPlaying={() => setPlaying(true)}
            onError={() => setFailed(true)} />
    )
}

function ProjectCard({ project, isPreview }: { project: ArchiveProject; isPreview: boolean }) {
    const [imageFailed, setImageFailed] = useState(false)
    const [hovered, setHovered] = useState(false)
    const [focused, setFocused] = useState(false)
    const reducedMotion = useReducedMotion()
    const cover = pickDisplayCover(project)
    const isVideo = isVideoCoverUrl(cover)
    const image = isVideo ? pickPosterCover(project) : cover
    const title = projectName(project.title)
    const facet = facetFor(project.slug)

    return (
        <li>
            <Link
                href={`/projects/${project.slug}`}
                className={styles.card}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onClick={() => trackPortfolioItemClick(project.slug || title, "project_archive_grid")}
            >
                <div className={styles.cover}>
                    {image && !imageFailed ? (
                        <Image src={image} alt={`${title} — project preview`} fill
                            sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1199px) calc((100vw - 122px) / 2), 539px"
                            className={styles.image} onError={() => setImageFailed(true)} />
                    ) : (
                        <span className={styles.coverFallback}>{title}</span>
                    )}
                    {isVideo && cover && (hovered || focused) && reducedMotion === false && (
                        <VideoPreview src={cover} />
                    )}
                    {isPreview && project._is_draft && <span className={styles.draft}>Draft</span>}
                </div>
                <div className={styles.cardMeta}>
                    <span>{facet ? facet.discipline.join(" · ") : project.category || "Project"}</span>
                    {project.year && <span>{project.year}</span>}
                </div>
                <div className={styles.cardTitle}>
                    <h3>{title}</h3>
                    <ArrowUpRight size={17} aria-hidden="true" />
                </div>
                {(project.subtitle || project.description) && (
                    <p className={styles.description}>{project.subtitle || project.description}</p>
                )}
            </Link>
        </li>
    )
}

/** The same project as a row of the list view: the client's name is the link, stretched over the row. */
function ProjectRow({ project, isPreview }: { project: ArchiveProject; isPreview: boolean }) {
    const facet = facetFor(project.slug)
    const title = projectName(project.title)

    return (
        <tr className={styles.row}>
            <th scope="row">
                <Link
                    href={`/projects/${project.slug}`}
                    className={styles.rowLink}
                    onClick={() => trackPortfolioItemClick(project.slug || title, "project_archive_list")}
                >
                    {title}
                </Link>
                {isPreview && project._is_draft && <span className={styles.rowDraft}>Draft</span>}
            </th>
            <td>{facet ? facet.discipline.join(", ") : project.category || "—"}</td>
            <td className={styles.colIndustry}>{facet?.industry ?? "—"}</td>
            <td className={styles.year}>
                {project.year || "—"}
                <ArrowUpRight size={15} aria-hidden="true" />
            </td>
        </tr>
    )
}

export function ProjectArchive() {
    const { data, loading, error, refresh, isPreview } = usePortfolioItems()
    const projects = (data as ArchiveProject[]).filter(project => project.slug).sort((a, b) => priority(a) - priority(b))
    const [featuredOnly, setFeaturedOnly] = useState(false)
    const [discipline, setDiscipline] = useState("")
    const [industry, setIndustry] = useState("")
    const [query, setQuery] = useState("")
    const [view, setView] = useState<"grid" | "list">("grid")
    // Only the options that have at least one project behind them.
    const disciplines = DISCIPLINES.filter(value => projects.some(project => facetFor(project.slug)?.discipline.includes(value)))
    const industries = Array.from(new Set(projects.map(project => facetFor(project.slug)?.industry).filter(Boolean))) as string[]
    industries.sort((a, b) => a.localeCompare(b))
    const filtered = projects.filter(project => {
        const facet = facetFor(project.slug)
        const searchable = [project.title, project.subtitle, project.description, project.category, project.services, ...(project.tech_tags || []), ...(facet?.discipline ?? []), facet?.industry].filter(Boolean).join(" ")
        return (!featuredOnly || isFeatured(project))
            && (!discipline || Boolean(facet?.discipline.includes(discipline as Discipline)))
            && (!industry || facet?.industry === industry)
            && normalize(searchable).includes(normalize(query.trim()))
    })
    const hasFilters = featuredOnly || discipline !== "" || industry !== "" || query !== ""
    function clearFilters() { setFeaturedOnly(false); setDiscipline(""); setIndustry(""); setQuery("") }

    return (
        <section className={styles.archive} aria-label="Explore projects">
            <h2 className="sr-only">Projects</h2>
            <div className={styles.toolbar}>
                <div className={styles.scope} role="group" aria-label="Project selection">
                    <button type="button" aria-pressed={!featuredOnly} onClick={() => setFeaturedOnly(false)}>
                        All projects <span>{loading ? "—" : projects.length}</span>
                    </button>
                    <button type="button" aria-pressed={featuredOnly} onClick={() => setFeaturedOnly(true)}>
                        Featured <span>{loading ? "—" : projects.filter(isFeatured).length}</span>
                    </button>
                </div>
                <div className={styles.filters}>
                    <div className={styles.select}>
                        <select aria-label="Filter by discipline" value={discipline} onChange={event => setDiscipline(event.target.value)}>
                            <option value="">All disciplines</option>
                            {disciplines.map(value => <option key={value} value={value}>{value}</option>)}
                        </select>
                        <ChevronDown size={14} aria-hidden="true" />
                    </div>
                    <div className={styles.select}>
                        <select aria-label="Filter by industry" value={industry} onChange={event => setIndustry(event.target.value)}>
                            <option value="">All industries</option>
                            {industries.map(value => <option key={value} value={value}>{value}</option>)}
                        </select>
                        <ChevronDown size={14} aria-hidden="true" />
                    </div>
                    <div className={styles.search}>
                        <Search size={15} aria-hidden="true" />
                        <input type="search" aria-label="Search projects" placeholder="Search projects" value={query} onChange={event => setQuery(event.target.value)} />
                        {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={14} /></button>}
                    </div>
                </div>
            </div>

            <div className={styles.results}>
                <p role="status" aria-live="polite">
                    {loading ? "Loading projects…" : `${filtered.length} ${filtered.length === 1 ? "project" : "projects"}${hasFilters ? ` of ${projects.length}` : " to explore"}`}
                </p>
                <div className={styles.resultsActions}>
                    {hasFilters && <button type="button" onClick={clearFilters}>Reset filters <X size={12} aria-hidden="true" /></button>}
                    <div className={styles.view} role="group" aria-label="View">
                        <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")}>
                            <LayoutGrid size={13} aria-hidden="true" /> Grid
                        </button>
                        <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>
                            <List size={13} aria-hidden="true" /> List
                        </button>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className={styles.grid} aria-hidden="true">
                    {Array.from({ length: 6 }, (_, i) => <div key={i} className={styles.skeleton} />)}
                </div>
            ) : error && projects.length === 0 ? (
                <div className={styles.empty}>
                    <h2>Projects couldn’t load.</h2>
                    <p>Please try again in a moment.</p>
                    <button type="button" onClick={() => refresh()}>Try again</button>
                </div>
            ) : filtered.length && view === "list" ? (
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th scope="col">Client</th>
                            <th scope="col">Discipline</th>
                            <th scope="col" className={styles.colIndustry}>Industry</th>
                            <th scope="col" className={styles.year}>Year</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map(project => <ProjectRow key={project.id} project={project} isPreview={isPreview} />)}
                    </tbody>
                </table>
            ) : filtered.length ? (
                <ul className={styles.grid}>
                    {filtered.map(project => <ProjectCard key={project.id} project={project} isPreview={isPreview} />)}
                </ul>
            ) : (
                <div className={styles.empty}>
                    <h2>{hasFilters ? "No matching projects." : "More work is on its way."}</h2>
                    <p>{hasFilters ? "Try a different search or reset the filters to explore all projects." : "Check back soon for new case studies."}</p>
                    {hasFilters && <button type="button" onClick={clearFilters}>Show all projects</button>}
                </div>
            )}
        </section>
    )
}
