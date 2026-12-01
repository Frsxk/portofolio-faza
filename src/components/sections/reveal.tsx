import type { ComponentProps } from "react"
import { motion } from "motion/react"

import { expressiveMotion, useReducedMotionAtMount } from "@/lib/design/motion"

const elements = {
  div: motion.div,
  header: motion.header,
  aside: motion.aside,
} as const

type RevealProps = ComponentProps<typeof motion.div> & {
  render?: keyof typeof elements
  delay?: number
}

/**
 * Fades and lifts content in the first time it scrolls into view. With
 * reduced motion it renders in place from the start, so nothing waits on
 * an observer to become visible.
 */
export function Reveal({ render = "div", delay = 0, ...props }: RevealProps) {
  const prefersReducedMotion = useReducedMotionAtMount()
  const Element = elements[render] as typeof motion.div

  return (
    <Element
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{
        ...expressiveMotion.spatial.slow,
        delay,
        opacity: { ...expressiveMotion.effects.slow, delay },
      }}
      {...props}
    />
  )
}
