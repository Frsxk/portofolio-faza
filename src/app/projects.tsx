import * as React from "react"
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react"

import { Button } from "@/components/m3e/button"
import { FilterChip } from "@/components/m3e/chip"
import { Icon } from "@/components/m3e/icon"
import { Shape } from "@/components/m3e/shape"
import { cn } from "@/lib/m3e/cn"
import { projectKinds, projects, toolbox, type Kind, type Project } from "./data"
import { FlexTitle } from "./flex-title"

const SPRING = { type: "spring" as const, stiffness: 260, damping: 26 }

/* Abstract cover art from library shapes; shapes morph while `lively`. */
function ProjectArt({ project, lively, large }: { project: Project; lively: boolean; large?: boolean }) {
  return (
    <div className={cn("relative size-full overflow-hidden", project.bg)}>
      {project.art.map((s, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.size}%`, aspectRatio: "1" }}
          initial={false}
          animate={{
            rotate: s.rotate + (lively ? (i % 2 ? -50 : 60) : 0),
            scale: lively ? (i === 0 ? 1.08 : 1.18) : 1,
            x: lively ? (i % 2 ? "-8%" : "6%") : "0%",
          }}
          transition={{ type: "spring", stiffness: 160, damping: 13, delay: i * 0.04 }}
        >
          <Shape name={lively ? s.hover : s.name} className={cn("size-full", s.fill)} />
        </motion.div>
      ))}
      {large && (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,transparent_0,transparent_40%,color-mix(in_oklab,var(--md-sys-color-scrim)_8%,transparent)_100%)]" />
      )}
    </div>
  )
}

function ProjectCard({
  project,
  featured,
  onOpen,
}: {
  project: Project
  featured: boolean
  onOpen: (p: Project, el: HTMLButtonElement) => void
}) {
  const [lively, setLively] = React.useState(false)
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.18 } }}
      transition={SPRING}
      className={cn(featured && "sm:col-span-2 lg:row-span-2")}
    >
      <motion.button
        type="button"
        layoutId={`card-${project.id}`}
        onClick={(e) => onOpen(project, e.currentTarget)}
        onHoverStart={() => setLively(true)}
        onHoverEnd={() => setLively(false)}
        onFocus={() => setLively(true)}
        onBlur={() => setLively(false)}
        className="group flex size-full cursor-pointer flex-col overflow-hidden bg-surface-container-low text-left outline-none focus-visible:ring-4 focus-visible:ring-primary"
        style={{ borderRadius: 32 }}
        animate={{ borderRadius: lively ? 56 : 32 }}
        whileTap={{ scale: 0.97 }}
        transition={SPRING}
      >
        <motion.div
          layoutId={`art-${project.id}`}
          className={cn("relative w-full overflow-hidden", featured ? "aspect-[4/3] lg:aspect-auto lg:flex-1" : "aspect-[4/3]")}
          style={{ borderRadius: 28 }}
        >
          <ProjectArt project={project} lively={lively} large={featured} />
          <div className="pointer-events-none absolute inset-4 flex items-center justify-center sm:inset-6">
            <img
              src={project.screenshot.src}
              alt=""
              loading="lazy"
              decoding="async"
              className="max-h-full max-w-full rounded-lg shadow-elevation-2"
            />
          </div>
        </motion.div>
        <div className="flex items-start justify-between gap-4 p-6">
          <div>
            <motion.h3
              layoutId={`title-${project.id}`}
              className={cn("text-on-surface", featured ? "text-headline-large" : "text-headline-small")}
              style={{ fontVariationSettings: '"wdth" 112, "wght" 680' }}
            >
              {project.title}
            </motion.h3>
            <p className="mt-2 max-w-[44ch] text-body-large text-on-surface-variant">{project.blurb}</p>
            <p className="mt-4 text-label-large text-on-surface-variant">
              {project.kinds.join(" · ")}
            </p>
          </div>
          <motion.span
            className="grid size-12 shrink-0 place-items-center bg-primary-container text-on-primary-container"
            animate={{ rotate: lively ? 45 : 0, borderRadius: lively ? 16 : 24 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            aria-hidden
          >
            <Icon name="arrow-outward" size={24} />
          </motion.span>
        </div>
      </motion.button>
    </motion.li>
  )
}

function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = React.useRef<HTMLButtonElement>(null)
  const panelRef = React.useRef<HTMLDivElement>(null)
  const titleId = `detail-${project.id}`

  React.useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key !== "Tab" || !panelRef.current) return
      const items = panelRef.current.querySelectorAll<HTMLElement>("button, a[href]")
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-3 sm:p-6">
      <motion.div
        className="absolute inset-0 bg-scrim/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        layoutId={`card-${project.id}`}
        className="relative flex max-h-[min(92svh,60rem)] w-full max-w-5xl flex-col overflow-hidden bg-surface-container-low shadow-elevation-3"
        style={{ borderRadius: 48 }}
        transition={SPRING}
      >
        <div className="overflow-y-auto overscroll-contain">
          <motion.div layoutId={`art-${project.id}`} className="relative w-full overflow-hidden bg-surface-container" style={{ borderRadius: 40 }}>
            <img src={project.screenshot.src} alt={project.screenshot.alt} className="mx-auto block h-auto max-h-[58svh] max-w-full object-contain" />
          </motion.div>
          <motion.div
            className="grid gap-10 p-6 sm:p-10 md:grid-cols-[1.4fr_1fr]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { ...SPRING, delay: 0.12 } }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
          >
            <div>
              <motion.h3
                id={titleId}
                layoutId={`title-${project.id}`}
                className="text-display-small text-on-surface"
                style={{ fontVariationSettings: '"wdth" 112, "wght" 680' }}
              >
                {project.title}
              </motion.h3>
              <p className="mt-2 text-title-medium text-primary">
                {project.role}
              </p>
              <p className="mt-6 max-w-[62ch] text-body-large text-on-surface">{project.description}</p>
              {(project.live || project.repositories?.length) ? (
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.live && (
                    <Button role="link" nativeButton={false} render={<a href={project.live} target="_blank" rel="noreferrer" />}>
                      Visit site
                      <Icon name="arrow-outward" data-icon="inline-end" />
                    </Button>
                  )}
                  {project.repositories?.map(({ label, href }) => (
                    <Button key={href} variant="outlined" role="link" nativeButton={false} render={<a href={href} target="_blank" rel="noreferrer" />}>
                      {label}
                    </Button>
                  ))}
                </div>
              ) : null}
            </div>
            <div>
              <h4 className="text-title-medium text-on-surface">Built with</h4>
              <p className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="rounded-lg border border-outline-variant px-3 py-1.5 text-label-large text-on-surface-variant">
                    {s}
                  </span>
                ))}
              </p>
            </div>
          </motion.div>
        </div>
        <Button
          ref={closeRef}
          variant="tonal"
          size="icon-md"
          aria-label="Close project"
          onClick={onClose}
          className="absolute top-4 right-4 shadow-elevation-2"
        >
          <Icon name="close" />
        </Button>
      </motion.div>
    </div>
  )
}

const FILTERS: ("All" | Kind)[] = ["All", ...projectKinds]

function Toolbox() {
  const reduce = useReducedMotion()
  return (
    <div className="mt-28 md:mt-40">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <FlexTitle as="h3" size="sub">
          Toolbox
        </FlexTitle>
        <p className="flex items-center gap-2 text-body-large text-on-surface-variant">
          <Icon name="pan-tool" size={20} />
          {reduce ? "Languages, libraries, and tools I use." : "Grab a chip and fling it. It always comes back."}
        </p>
      </div>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {toolbox.map((g, gi) => (
          <div
            key={g.group}
            className={cn(
              "relative overflow-hidden p-7",
              gi === 0 && "rounded-[48px_48px_48px_16px] bg-primary-container text-on-primary-container",
              gi === 1 && "rounded-[16px_48px_48px_48px] bg-secondary-container text-on-secondary-container",
              gi === 2 && "rounded-[48px_16px_48px_48px] bg-tertiary-container text-on-tertiary-container"
            )}
          >
            <div className="flex items-center gap-3">
              <Shape
                name={g.shape}
                className={cn("size-10", gi === 0 ? "bg-primary" : gi === 1 ? "bg-secondary" : "bg-tertiary")}
              />
              <h4 className="text-headline-small" style={{ fontVariationSettings: '"wdth" 120, "wght" 700' }}>
                {g.group}
              </h4>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {g.items.map((item, i) => (
                <motion.li
                  key={item}
                  drag={!reduce}
                  dragSnapToOrigin
                  dragElastic={0.7}
                  dragTransition={{ bounceStiffness: 380, bounceDamping: 12 }}
                  whileHover={reduce ? undefined : { scale: 1.06, rotate: i % 2 ? 3 : -3 }}
                  whileDrag={{ scale: 1.18, rotate: i % 2 ? -10 : 10, zIndex: 20 }}
                  className="relative cursor-grab touch-pan-y rounded-xl bg-surface-container-lowest/90 px-4 py-2.5 text-label-large text-on-surface shadow-elevation-1 select-none active:cursor-grabbing"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Projects() {
  const [filter, setFilter] = React.useState<(typeof FILTERS)[number]>("All")
  const [open, setOpen] = React.useState<Project | null>(null)
  const opener = React.useRef<HTMLButtonElement | null>(null)

  const shown = projects.filter((p) => filter === "All" || p.kinds.includes(filter))

  const close = React.useCallback(() => {
    setOpen(null)
    window.setTimeout(() => opener.current?.focus({ preventScroll: true }), 50)
  }, [])

  return (
    <section id="projects" aria-labelledby="projects-title" className="wrap py-28 md:py-40">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <FlexTitle id="projects-title">Projects</FlexTitle>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 pb-3">
          {FILTERS.map((f) => (
            <FilterChip key={f} pressed={filter === f} onPressedChange={() => setFilter(f)}>
              {f}
            </FilterChip>
          ))}
        </div>
      </div>

      <LayoutGroup>
        <motion.ul layout className="mt-12 grid auto-rows-auto gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                featured={i === 0 && shown.length > 1}
                onOpen={(proj, el) => {
                  opener.current = el
                  setOpen(proj)
                }}
              />
            ))}
          </AnimatePresence>
        </motion.ul>
        <AnimatePresence>{open && <ProjectDetail key={open.id} project={open} onClose={close} />}</AnimatePresence>
      </LayoutGroup>

      <Toolbox />
    </section>
  )
}
