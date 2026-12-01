import { motion, useReducedMotion, type Variants } from "motion/react"

import { Button } from "@/components/m3e/button"
import { Icon } from "@/components/m3e/icon"
import { HeroSculpture } from "@/components/sections/hero-sculpture"
import type { PortfolioContent } from "@/content/types"
import { expressiveMotion, useReducedMotionAtMount } from "@/lib/design/motion"

const introContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
}

const introItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ...expressiveMotion.spatial.default, opacity: expressiveMotion.effects.default },
  },
}

export function HeroSection({
  identity,
  tagline,
}: {
  identity: PortfolioContent["identity"]
  tagline: string
}) {
  const prefersReducedMotion = useReducedMotion() ?? true
  const reducedAtMount = useReducedMotionAtMount()

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative pt-12 pb-4 min-[600px]:pt-16 min-[840px]:pt-24 min-[840px]:pb-8"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 min-[600px]:px-6 min-[840px]:grid-cols-12 min-[840px]:gap-12 min-[840px]:px-8">
        <motion.div
          className="flex min-w-0 flex-col items-start min-[840px]:col-span-7"
          variants={introContainer}
          initial={reducedAtMount ? false : "hidden"}
          animate="visible"
        >
          <motion.p variants={introItem} className="font-mono text-label-large text-primary">{identity.indexLine}</motion.p>
          <motion.h1
            variants={introItem}
            id="hero-heading"
            className="mt-3 max-w-[18ch] text-display-small-emphasized text-on-surface min-[600px]:text-display-medium-emphasized"
          >
            {identity.headline}
          </motion.h1>
          <motion.p variants={introItem} className="mt-5 max-w-[62ch] text-body-large text-on-surface-variant">{identity.positioning}</motion.p>
          <motion.div variants={introItem} className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              variant="filled"
              size="md"
              render={<a href={identity.primaryCta.href} />}
              nativeButton={false}
              disableRipple={Boolean(prefersReducedMotion)}
            >
              <span>{identity.primaryCta.label}</span>
              <Icon name="arrow_downward" size={20} />
            </Button>
            <Button
              variant="tonal"
              size="md"
              render={<a href={identity.secondaryCta.href} />}
              nativeButton={false}
              disableRipple={Boolean(prefersReducedMotion)}
            >
              {identity.secondaryCta.label}
            </Button>
          </motion.div>
          <motion.p variants={introItem} className="mt-6 max-w-[62ch] rounded-lg border border-outline-variant/50 bg-surface-container-low px-3.5 py-2.5 text-body-medium text-on-surface-variant">
            {tagline}
          </motion.p>
        </motion.div>
        <div className="flex min-w-0 justify-center min-[840px]:col-span-5 min-[840px]:justify-end">
          <HeroSculpture
            telemetry={identity.heroTelemetry}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
      </div>
    </section>
  )
}
