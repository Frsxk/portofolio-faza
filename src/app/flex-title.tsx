import * as React from "react"
import { motion, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"

import { cn } from "@/lib/m3e/cn"

/*
 * A heading whose Roboto Flex width and weight open up as it scrolls into
 * view: condensed and light below the fold, wide and heavy at reading height.
 */
export function FlexTitle({
  as = "h2",
  children,
  className,
  size = "section",
  id,
}: {
  as?: "h2" | "h3"
  children: React.ReactNode
  className?: string
  size?: "section" | "sub"
  id?: string
}) {
  const ref = React.useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 45%"] })
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 22 })
  const wdth = useTransform(p, [0, 1], reduce ? [112, 112] : [25, 112])
  const wght = useTransform(p, [0, 1], reduce ? [820, 820] : [200, 820])
  const settings = useMotionTemplate`"wght" ${wght}, "wdth" ${wdth}`
  const Tag = as === "h2" ? motion.h2 : motion.h3

  return (
    <Tag
      ref={ref}
      id={id}
      className={cn(
        "origin-left pb-[0.2em] leading-[0.9] tracking-[-0.02em] text-on-surface",
        size === "section" ? "text-[clamp(3.5rem,11vw,10rem)]" : "text-[clamp(2.5rem,6vw,5rem)]",
        className
      )}
      style={{ fontVariationSettings: settings }}
    >
      {children}
    </Tag>
  )
}
