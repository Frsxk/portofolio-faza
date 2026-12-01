import { Reveal } from "@/components/sections/reveal"
import { cn } from "@/lib/m3e/cn"

export function SectionIntro({
  headingId,
  index,
  heading,
  lead,
  className,
}: {
  headingId: string
  index: string
  heading: string
  lead: string
  className?: string
}) {
  return (
    <Reveal render="header" className={cn("max-w-3xl", className)}>
      <p className="font-mono text-label-large text-primary">{index}</p>
      <h2
        id={headingId}
        className="mt-3 text-headline-large-emphasized text-on-surface min-[840px]:text-display-small-emphasized"
      >
        {heading}
      </h2>
      <p className="mt-5 max-w-2xl text-body-large text-on-surface-variant">{lead}</p>
    </Reveal>
  )
}
