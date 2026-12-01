import { useId, useState } from "react"
import { motion, useReducedMotion } from "motion/react"

import { ModeSwitcher } from "@/components/layout/mode-switcher"
import { Badge } from "@/components/m3e/badge"
import { Button } from "@/components/m3e/button"
import { Icon } from "@/components/m3e/icon"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/m3e/sheet"
import type { NavItem, PortfolioContent } from "@/content/types"
import { expressiveMotion } from "@/lib/design/motion"
import { cn } from "@/lib/m3e/cn"

function NavLinks({
  items,
  activeSection,
  orientation,
  onNavigate,
}: {
  items: readonly NavItem[]
  activeSection?: NavItem["id"]
  orientation: "horizontal" | "vertical"
  onNavigate?: () => void
}) {
  const indicatorId = useId()
  const prefersReducedMotion = useReducedMotion()

  return items.map((item) => {
    const active = activeSection === item.id
    return (
      <span key={item.id} className={cn("relative flex", orientation === "vertical" && "w-full")}>
        {active && (
          <motion.span
            layoutId={indicatorId}
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-secondary-container"
            transition={expressiveMotion.spatial.default}
          />
        )}
        <Button
          variant="text"
          size="md"
          className={cn(
            orientation === "vertical" && "w-full justify-start px-4",
            active && "text-on-secondary-container"
          )}
          render={
            <a
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "true" : undefined}
            />
          }
          nativeButton={false}
          disableRipple={Boolean(prefersReducedMotion)}
        >
          {item.label}
        </Button>
      </span>
    )
  })
}

export function SiteHeader({
  content,
  activeSection,
}: {
  content: PortfolioContent
  activeSection?: NavItem["id"]
}) {
  const [open, setOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant/60 bg-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 min-[600px]:px-6 min-[840px]:px-8">
        <a
          href="#top"
          className="focus-ring state-layer relative inline-flex min-h-12 min-w-0 items-center gap-3 rounded-lg px-2 py-1 text-on-surface"
        >
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-primary-container font-mono text-label-large font-semibold text-on-primary-container">
            {content.identity.monogram}
          </span>
          {/* On narrow phones the name wraps inside its own box instead of
              pushing the controls onto a second header row. */}
          <span className="min-w-0 text-title-medium leading-tight font-medium">
            {content.identity.displayName}
          </span>
          <Badge variant="tertiary" className="hidden shrink-0 min-[600px]:inline-flex">
            {content.meta.editionLabel}
          </Badge>
        </a>

        {/* The full nav only fits on one row from 1024px; below that it
            lives in the menu sheet. */}
        <nav aria-label="Primary sections" className="hidden items-center gap-1 min-[1024px]:flex">
          <NavLinks
            items={content.navigation}
            activeSection={activeSection}
            orientation="horizontal"
          />
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ModeSwitcher />
          <div className="min-[1024px]:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="tonal"
                    size="md"
                    disableRipple={Boolean(prefersReducedMotion)}
                    className="px-4 max-[479px]:w-14 max-[479px]:px-0"
                  />
                }
              >
                <Icon name="menu" size={20} />
                <span className="max-[479px]:sr-only">Menu</span>
              </SheetTrigger>
              <SheetContent
                side="right"
                showCloseButton={false}
                className="flex flex-col justify-between overflow-y-auto bg-surface-container-low p-3"
              >
                <div>
                  <div className="mb-2 flex justify-end">
                    <SheetClose
                      render={
                        <Button
                          variant="text"
                          size="icon-md"
                          aria-label="Close menu"
                          disableRipple={Boolean(prefersReducedMotion)}
                        />
                      }
                    >
                      <Icon name="close" size={20} />
                    </SheetClose>
                  </div>
                  <SheetHeader className="px-4 pt-0 pb-0">
                    <SheetTitle>{content.identity.displayName}</SheetTitle>
                    <SheetDescription>{content.identity.role}</SheetDescription>
                  </SheetHeader>
                  <nav aria-label="Mobile sections" className="mt-6 flex flex-col gap-1">
                    <NavLinks
                      items={content.navigation}
                      activeSection={activeSection}
                      orientation="vertical"
                      onNavigate={() => setOpen(false)}
                    />
                  </nav>
                </div>
                <p className="px-4 pb-3 text-body-medium text-on-surface-variant">
                  {content.meta.tagline}
                </p>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
