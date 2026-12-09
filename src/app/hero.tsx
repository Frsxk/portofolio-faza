import * as React from "react"
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"

import { Button } from "@/components/m3e/button"
import { Icon } from "@/components/m3e/icon"
import { Shape, type ShapeName } from "@/components/m3e/shape"
import { useM3Theme } from "@/components/m3e/m3-theme-provider"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/m3e/tooltip"
import { person, seeds } from "./data"

/* ------------------------------------------------------------------ */
/* Letters that swell toward the pointer (Roboto Flex wdth + wght)     */
/* ------------------------------------------------------------------ */

const REST = { wght: 640, wdth: 82 }
const PEAK = { wght: 1000, wdth: 151 }
const REACH = 260 // px

type Letter = { el: HTMLSpanElement | null; wght: MotionValue<number>; wdth: MotionValue<number> }

function FlexLetter({
  char,
  index,
  register,
}: {
  char: string
  index: number
  register: (i: number, l: Letter) => void
}) {
  const reduce = useReducedMotion()
  const wght = useSpring(reduce ? REST.wght : 100, { stiffness: 220, damping: 18, mass: 0.9 })
  const wdth = useSpring(reduce ? REST.wdth : 25, { stiffness: 220, damping: 18, mass: 0.9 })
  const settings = useMotionTemplate`"wght" ${wght}, "wdth" ${wdth}`
  const ref = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    register(index, { el: ref.current, wght, wdth })
  }, [index, register, wght, wdth])

  return (
    <motion.span
      ref={ref}
      aria-hidden
      className="inline-block will-change-[font-variation-settings]"
      style={{ fontVariationSettings: settings }}
      initial={reduce ? false : { y: "0.5em", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.25 + index * 0.055 }}
    >
      {char}
    </motion.span>
  )
}

function FlexName() {
  const reduce = useReducedMotion()
  const letters = React.useRef<Letter[]>([])
  const register = React.useCallback((i: number, l: Letter) => {
    letters.current[i] = l
  }, [])

  const pull = React.useCallback((x: number, y: number) => {
    for (const l of letters.current) {
      if (!l?.el) continue
      const r = l.el.getBoundingClientRect()
      const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2))
      const t = Math.max(0, 1 - d / REACH) ** 1.6
      l.wght.set(REST.wght + (PEAK.wght - REST.wght) * t)
      l.wdth.set(REST.wdth + (PEAK.wdth - REST.wdth) * t)
    }
  }, [])

  const release = React.useCallback(() => {
    for (const l of letters.current) {
      l?.wght.set(REST.wght)
      l?.wdth.set(REST.wdth)
    }
  }, [])

  // entrance: letters open from hairline-condensed, then one sweep shows the trick
  React.useEffect(() => {
    if (reduce) return
    const settle = window.setTimeout(release, 300)
    let stop: (() => void) | undefined
    const sweep = window.setTimeout(() => {
      const first = letters.current[0]?.el?.getBoundingClientRect()
      const last = letters.current.at(-1)?.el?.getBoundingClientRect()
      if (!first || !last) return
      const controls = animate(first.left - 100, last.right + 100, {
        duration: 1.5,
        ease: [0.3, 0, 0.2, 1],
        onUpdate: (x) => {
          const progress = (x - first.left) / Math.max(1, last.right - first.left)
          const y = first.top + first.height / 2 + (last.top - first.top) * Math.min(1, Math.max(0, progress))
          pull(x, y)
        },
        onComplete: release,
      })
      stop = () => controls.stop()
    }, 1500)
    return () => {
      window.clearTimeout(settle)
      window.clearTimeout(sweep)
      stop?.()
    }
  }, [reduce, pull, release])

  // follow the pointer anywhere in the first screen, not only over the letters
  React.useEffect(() => {
    if (reduce) return
    let frame = 0
    const move = (e: PointerEvent) => {
      if (window.scrollY > window.innerHeight) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => pull(e.clientX, e.clientY))
    }
    const leave = () => release()
    window.addEventListener("pointermove", move, { passive: true })
    document.documentElement.addEventListener("pointerleave", leave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", move)
      document.documentElement.removeEventListener("pointerleave", leave)
    }
  }, [reduce, pull, release])

  const lines = person.name.split(" ")
  let n = 0
  return (
    <h1
      className="relative z-10 font-flex text-[min(16cqw,9rem)] leading-[0.82] tracking-[-0.02em] text-on-surface select-none"
    >
      <span className="sr-only">{person.name}</span>
      {lines.map((word) => (
        <span key={word} className="block whitespace-nowrap">
          {[...word].map((c) => {
            const i = n++
            return <FlexLetter key={i} char={c} index={i} register={register} />
          })}
        </span>
      ))}
    </h1>
  )
}

/* ------------------------------------------------------------------ */
/* Visual: a morphing shape with a flippable photo frame on top        */
/* ------------------------------------------------------------------ */

const HERO_SHAPES: ShapeName[] = [
  "12-sided-cookie",
  "4-leaf-clover",
  "sunny",
  "puffy-diamond",
  "flower",
  "soft-burst",
  "gem",
  "8-leaf-clover",
]

function PhotoFace({
  photo,
  back,
  hidden,
}: {
  photo: (typeof person.photos)["casual"]
  back?: boolean
  hidden: boolean
}) {
  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-[36px] border-[10px] border-surface-container-lowest bg-surface-container-lowest shadow-elevation-3"
      style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: back ? "rotateY(180deg)" : undefined }}
      aria-hidden={hidden || undefined}
    >
      <img src={photo.src} alt={photo.alt} className="size-full rounded-[26px] object-cover" draggable={false} />
      <span className="absolute bottom-3 left-3 rounded-full bg-surface-container-lowest/90 px-3 py-1 text-label-large text-on-surface">
        {photo.caption}
      </span>
    </div>
  )
}

function PhotoFrame() {
  const reduce = useReducedMotion()
  const [casual, setCasual] = React.useState(false)
  const { professional, casual: relaxed } = person.photos
  const label = casual ? "Switch to professional image" : "Switch to casual image"

  return (
    <motion.div
      className="absolute top-1/2 left-1/2 z-10 aspect-[3/4] w-[54%] -translate-x-1/2 -translate-y-1/2"
      style={{ perspective: 1400 }}
      initial={reduce ? false : { y: 60, opacity: 0, rotate: -14 }}
      animate={{ y: 0, opacity: 1, rotate: casual ? 4 : -4 }}
      transition={{ type: "spring", stiffness: 160, damping: 15, delay: 0 }}
    >
      <motion.div
        className="relative size-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: casual ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 16, mass: 1.1 }}
      >
        <PhotoFace photo={professional} hidden={casual} />
        <PhotoFace photo={relaxed} back hidden={!casual} />
      </motion.div>

      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="filled"
              size="icon-md"
              aria-label={label}
              onClick={() => setCasual((v) => !v)}
              className="absolute -right-5 -bottom-5 z-20 shadow-elevation-3"
            />
          }
        >
          <motion.span
            className="inline-flex"
            animate={{ rotate: casual ? 360 : 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 16 }}
          >
            <Icon name="360" size={26} />
          </motion.span>
        </TooltipTrigger>
        <TooltipContent side="top" sideOffset={10} className="px-3 py-1.5 text-body-medium">
          {label}
        </TooltipContent>
      </Tooltip>
    </motion.div>
  )
}

function HeroVisual({ scrollY }: { scrollY: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const [i, setI] = React.useState(0)
  const [tapped, setTapped] = React.useState(false)
  const rotate = useTransform(scrollY, [0, 900], [0, 120])
  const lift = useTransform(scrollY, [0, 900], [0, -80])
  const spin = useMotionValue(0)
  const totalRotate = useTransform(() => rotate.get() + spin.get())

  React.useEffect(() => {
    if (reduce || tapped) return
    const id = window.setInterval(() => setI((v) => (v + 1) % HERO_SHAPES.length), 3200)
    return () => window.clearInterval(id)
  }, [reduce, tapped])

  const next = () => {
    setTapped(true)
    setI((v) => (v + 1) % HERO_SHAPES.length)
    if (!reduce) animate(spin, spin.get() + 72, { type: "spring", stiffness: 140, damping: 14 })
  }

  return (
    <motion.div
      className="relative aspect-square w-full"
      style={{ y: lift }}
      initial={reduce ? false : { scale: 0.3, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
    >
      {/* the shape is decorative: tapping it morphs, but it is not a keyboard stop */}
      <motion.div
        aria-hidden
        onClick={next}
        className="absolute inset-0 cursor-pointer"
        style={{ rotate: totalRotate }}
        whileTap={reduce ? undefined : { scale: 0.95 }}
      >
        <Shape
          name={HERO_SHAPES[i]}
          className="size-full bg-primary-container"
          style={{
            backgroundImage:
              "repeating-radial-gradient(circle at 50% 50%, transparent 0 22px, color-mix(in oklab, var(--md-sys-color-primary) 14%, transparent) 22px 24px)",
          }}
        />
        <Shape
          name={HERO_SHAPES[(i + 3) % HERO_SHAPES.length]}
          className="absolute top-[62%] left-[2%] size-[28%] bg-tertiary"
        />
      </motion.div>
      <PhotoFrame />
    </motion.div>
  )
}
/* ------------------------------------------------------------------ */
/* Dynamic color: the visitor picks the seed                          */
/* ------------------------------------------------------------------ */

export function SeedPicker({ className }: { className?: string }) {
  const { theme, updateTheme } = useM3Theme()
  const current = theme.source.primary.toLowerCase()

  const pick = (s: (typeof seeds)[number]) => {
    const root = document.documentElement
    root.classList.add("theme-ease")
    updateTheme({ source: { primary: s.hex, secondary: s.secondary, tertiary: s.tertiary }, variant: "image" })
    window.setTimeout(() => root.classList.remove("theme-ease"), 700)
  }

  return (
    <div className={className} role="group" aria-label="Pick the site color">
      <p className="mb-3 text-title-small text-on-surface-variant">Pick a color for this page</p>
      <div className="flex items-center gap-2">
        {seeds.map((s) => {
          const on = current === s.hex.toLowerCase()
          return (
            <motion.button
              key={s.hex}
              type="button"
              aria-pressed={on}
              aria-label={s.name}
              title={s.name}
              onClick={() => pick(s)}
              className="relative grid size-12 cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-on-surface"
              whileHover={{ scale: 1.12, rotate: 12 }}
              whileTap={{ scale: 0.88 }}
              transition={{ type: "spring", stiffness: 420, damping: 16 }}
            >
              <Shape name={on ? s.shape : "circle"} className="size-full" style={{ backgroundColor: s.hex }} />
              {on && (
                <motion.span
                  layoutId="seed-check"
                  className="absolute inset-0 grid place-items-center text-white"
                  transition={{ type: "spring", stiffness: 380, damping: 26 }}
                >
                  <Icon name="check" size={22} />
                </motion.span>
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Greeting: a speech bubble that points at the name                  */
/* ------------------------------------------------------------------ */

function Greeting() {
  const reduce = useReducedMotion()
  const [waves, setWaves] = React.useState(0)
  return (
    <motion.p
      className="relative mb-4 inline-flex origin-bottom-left items-center gap-3 rounded-[28px] rounded-bl-[6px] bg-primary-container py-3 pr-6 pl-4 text-on-primary-container sm:mb-5"
      style={{ fontVariationSettings: '"wdth" 110, "wght" 560' }}
      initial={reduce ? false : { scale: 0.3, opacity: 0, rotate: -8 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.1 }}
      onAnimationComplete={() => setWaves((w) => (w === 0 ? 1 : w))}
      onHoverStart={() => setWaves((w) => w + 1)}
    >
      <motion.span
        key={waves}
        className="inline-flex origin-[70%_90%]"
        animate={reduce || waves === 0 ? undefined : { rotate: [0, 18, -8, 16, -4, 10, 0] }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      >
        <Icon name="waving-hand" fill size={30} />
      </motion.span>
      <span className="text-[clamp(1.25rem,2.2vw,1.75rem)] leading-none">Hello, I&rsquo;m</span>
      {/* tail, pointing down at the name */}
      <span
        aria-hidden
        className="absolute -bottom-[10px] left-0 size-3 bg-primary-container"
        style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
      />
    </motion.p>
  )
}

/* ------------------------------------------------------------------ */

export function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()

  const appear = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { type: "spring" as const, stiffness: 200, damping: 22, delay },
        }

  return (
    <section id="home" aria-label="Introduction" className="relative isolate overflow-hidden pt-10 pb-32 lg:min-h-[100svh] lg:pt-16">
      <div
        className="wrap grid gap-x-12 gap-y-10 [grid-template-areas:'name'_'visual'_'intro'_'swatch'] lg:min-h-[calc(100svh-12rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:[grid-template-areas:'name_visual'_'intro_swatch']"
      >
        <div className="relative z-10 min-w-0 self-end [container-type:inline-size] [grid-area:name]">
          <Greeting />
          <FlexName />
        </div>

        <div className="w-[min(100%,26rem)] justify-self-center [grid-area:visual] sm:w-[min(100%,30rem)] lg:w-full lg:max-w-[34rem] lg:self-center lg:justify-self-end">
          <HeroVisual scrollY={scrollY} />
        </div>

        <div className="max-w-[38rem] self-start [grid-area:intro]">
          <motion.p {...appear(0.9)} className="text-headline-small text-on-surface text-pretty sm:text-headline-medium">
            {person.intro}
          </motion.p>
          <motion.div {...appear(1.05)} className="mt-8 flex flex-wrap gap-3">
            <Button size="md" render={<a href="#projects" />} role="link" nativeButton={false}>
              <Icon name="arrow-downward" data-icon="inline-start" />
              See projects
            </Button>
            <Button size="md" variant="tonal" render={<a href="#contact" />} role="link" nativeButton={false}>
              Say hello
            </Button>
            <Button size="md" variant="outlined" render={<a href={person.cv} target="_blank" rel="noreferrer" />} role="link" nativeButton={false}>
              View my CV
              <Icon name="arrow-outward" data-icon="inline-end" />
            </Button>
          </motion.div>
        </div>

        <motion.div {...appear(1.2)} className="self-start [grid-area:swatch] lg:justify-self-end">
          <SeedPicker />
        </motion.div>
      </div>
    </section>
  )
}
