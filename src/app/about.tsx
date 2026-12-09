import * as React from "react"
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"

import { Button } from "@/components/m3e/button"
import { Icon } from "@/components/m3e/icon"
import { Shape } from "@/components/m3e/shape"
import { about, experience, person, type Role } from "./data"
import { FlexTitle } from "./flex-title"

/*
 * A vertical M3E wavy progress line: the part you have scrolled past is a
 * wave in primary, the rest is a straight track. Near the progress point the
 * wave's amplitude eases down to zero, so the two meet with no gap or dot.
 */
const RAIL_X = 12
const AMP = 5
const WAVELENGTH = 28
const RAMP = 36 // px over which the wave flattens into the track

function WavyRail({ target }: { target: React.RefObject<HTMLElement | null> }) {
  const [h, setH] = React.useState(0)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target, offset: ["start 75%", "end 55%"] })
  const spring = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  React.useEffect(() => {
    const el = target.current
    if (!el) return
    const ro = new ResizeObserver(() => setH(el.offsetHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [target])

  // y where the wave stops and the straight track begins
  const edge = useTransform(spring, (v) => (reduce ? h : Math.max(0, Math.min(1, v)) * h))

  const wave = useTransform(edge, (end) => {
    if (!h || end < 1) return `M ${RAIL_X} 0`
    let d = `M ${RAIL_X} 0`
    for (let y = 2; y < end; y += 2) {
      const envelope = Math.min(1, (end - y) / RAMP, y / RAMP)
      d += ` L ${(RAIL_X + AMP * envelope * Math.sin((y / WAVELENGTH) * Math.PI * 2)).toFixed(2)} ${y}`
    }
    return d + ` L ${RAIL_X} ${end.toFixed(1)}`
  })
  const track = useTransform(edge, (end) => `M ${RAIL_X} ${end.toFixed(1)} L ${RAIL_X} ${h}`)

  return (
    <svg className="pointer-events-none absolute top-0 left-[calc(var(--rail-x)-12px)] h-full w-6 overflow-visible" aria-hidden>
      <motion.path d={track} fill="none" className="stroke-outline-variant" strokeWidth="4" strokeLinecap="butt" />
      <motion.path d={wave} fill="none" className="stroke-primary" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function RoleItem({ role, index }: { role: Role; index: number }) {
  const ref = React.useRef<HTMLLIElement>(null)
  const active = useInView(ref, { margin: "-40% 0px -45% 0px" })
  const [open, setOpen] = React.useState(false)
  const listId = React.useId()

  return (
    <li
      ref={ref}
      className="relative grid grid-cols-[var(--rail-col)_1fr] gap-x-6 pb-14 last:pb-0 md:grid-cols-[9rem_var(--rail-col)_1fr]"
    >
      <p className="col-start-2 row-start-1 pt-3 text-title-medium text-on-surface-variant tabular-nums md:col-start-1 md:text-right">
        {role.years}
      </p>
      <div className="col-start-1 row-span-2 row-start-1 flex items-start justify-center md:col-start-2">
        <motion.div
          animate={{ scale: active ? 1 : 0.55, rotate: active ? 45 * (index + 1) : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 15 }}
          className="relative z-10 mt-1"
        >
          <Shape
            name={active ? role.shape : "circle"}
            className={active ? "size-11 bg-primary" : "size-11 bg-outline-variant"}
          />
        </motion.div>
      </div>
      <div className="col-start-2 md:col-start-3 md:row-start-1">
        <h4 className="text-headline-medium text-on-surface" style={{ fontVariationSettings: '"wdth" 110, "wght" 640' }}>
          {role.title}
        </h4>
        <p className="mt-1 text-title-large text-primary">{role.company}</p>
        <p className="mt-3 max-w-[60ch] text-body-large text-on-surface-variant">{role.summary}</p>
        <Button
          variant="text"
          size="sm"
          className="mt-2 -ml-3"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((v) => !v)}
        >
          <motion.span animate={{ rotate: open ? 180 : 0 }} className="inline-flex" data-icon="inline-start">
            <Icon name="expand-more" size={20} />
          </motion.span>
          {open ? "Hide highlights" : "Show highlights"}
        </Button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              id={listId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="overflow-hidden"
            >
              {role.highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22, delay: 0.05 * i }}
                  className="mt-2 flex max-w-[60ch] gap-3 rounded-2xl bg-surface-container px-4 py-3 text-body-medium text-on-surface first:mt-3"
                >
                  <Shape name="4-sided-cookie" className="mt-0.5 size-4 bg-tertiary" />
                  {h}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </li>
  )
}

function Experience() {
  const listRef = React.useRef<HTMLOListElement>(null)
  return (
    <div className="mt-28 md:mt-40">
      <FlexTitle as="h3" size="sub" id="experience-title">
        Experience
      </FlexTitle>
      <div className="relative mt-12 [--rail-col:2.75rem] [--rail-x:1.375rem] md:[--rail-x:calc(9rem+1.5rem+1.375rem)]">
        <WavyRail target={listRef} />
        <ol ref={listRef} aria-labelledby="experience-title" className="relative">
          {experience.map((r, i) => (
            <RoleItem key={r.company} role={r} index={i} />
          ))}
        </ol>
      </div>
    </div>
  )
}

export function About() {
  const facts = [
    { icon: "location-on", text: `Based in ${person.city}` },
    { icon: "schedule", text: person.availability },
    { icon: "bolt", text: person.now },
  ]
  return (
    <section id="about" aria-labelledby="about-title" className="wrap py-28 md:py-40">
      <FlexTitle id="about-title">About</FlexTitle>
      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <p
          className="text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.12] text-on-surface text-balance lg:col-span-7"
          style={{ fontVariationSettings: '"wdth" 96, "wght" 460' }}
        >
          {about.statement}
        </p>
        <div className="lg:col-span-5">
          {about.bio.map((p) => (
            <p key={p.slice(0, 12)} className="mb-5 max-w-[60ch] text-[1.125rem] leading-[1.6] text-on-surface-variant">
              {p}
            </p>
          ))}
          <ul className="mt-8 overflow-hidden rounded-[28px] bg-surface-container-low">
            {facts.map((f) => (
              <li key={f.icon} className="flex items-center gap-4 border-b border-outline-variant/50 px-5 py-4 last:border-0">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary-container text-on-secondary-container">
                  <Icon name={f.icon} size={22} />
                </span>
                <span className="text-body-large text-on-surface">{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Experience />
    </section>
  )
}
