import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { Icon as BrandIcon } from "@iconify/react/offline"

import { Button } from "@/components/m3e/button"
import { Icon } from "@/components/m3e/icon"
import { LoadingIndicator } from "@/components/m3e/loading-indicator"
import { Shape } from "@/components/m3e/shape"
import { TextField } from "@/components/m3e/text-field"
import { toast } from "@/components/m3e/toast"
import brandIcons from "./brand-icons"
import { registerIcons } from "@/components/m3e/icon"
import { person } from "./data"

registerIcons(brandIcons)
import { FlexTitle } from "./flex-title"

type Status = "idle" | "sending" | "sent"
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function SendButton({ status }: { status: Status }) {
  const reduce = useReducedMotion()
  return (
    <motion.button
      layout={!reduce}
      type="submit"
      disabled={status !== "idle"}
      aria-live="polite"
      className="state-layer relative flex h-16 cursor-pointer items-center justify-center gap-3 overflow-hidden bg-primary px-8 text-title-large text-on-primary outline-none focus-ring disabled:cursor-default"
      style={{ borderRadius: status === "idle" ? 32 : 20, minWidth: status === "idle" ? 0 : 64 }}
      whileTap={status === "idle" ? { scale: 0.95, borderRadius: 16 } : undefined}
      transition={{ type: "spring", stiffness: 340, damping: 24 }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {status === "idle" && (
          <motion.span key="idle" className="flex items-center gap-3" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}>
            Send message
            <Icon name="send" size={22} />
          </motion.span>
        )}
        {status === "sending" && (
          <motion.span key="sending" className="-mx-6 flex items-center" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.4 }}>
            <LoadingIndicator size={48} className="text-on-primary" aria-label="Sending" />
          </motion.span>
        )}
        {status === "sent" && (
          <motion.span key="sent" className="flex items-center gap-2" initial={{ opacity: 0, scale: 0.4, rotate: -30 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0 }}>
            <Icon name="check" size={26} />
            Done
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

export function Contact() {
  const [status, setStatus] = React.useState<Status>("idle")
  const [errors, setErrors] = React.useState<{ name?: string; email?: string; message?: string }>({})

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()
    const next = {
      name: name ? undefined : "Add your name so I know who to reply to.",
      email: EMAIL.test(email) ? undefined : "Enter an email address like name@example.com.",
      message: message ? undefined : "Write a line or two about what you have in mind.",
    }
    setErrors(next)
    if (next.name || next.email || next.message) {
      form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus()
      return
    }
    setStatus("sending")
    window.setTimeout(() => {
      setStatus("sent")
      toast.add({
        title: "Nothing was sent",
        description: "This is a demo form. Connect it to a form service to receive messages.",
        type: "info",
      })
      form.reset()
      window.setTimeout(() => setStatus("idle"), 2600)
    }, 1800)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      toast.add({ title: "Email copied", description: person.email, type: "success" })
    } catch {
      toast.add({ title: "Couldn't copy", description: `Select it instead: ${person.email}`, type: "error" })
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden rounded-t-[64px] bg-primary-container pt-24 pb-36 text-on-primary-container md:rounded-t-[120px] md:pt-36"
    >
      <Shape name="very-sunny" className="pointer-events-none absolute -top-24 -right-24 size-80 bg-primary/15 md:size-[34rem]" aria-hidden />
      <div className="wrap relative grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <FlexTitle id="contact-title" className="text-on-primary-container">
            Contact
          </FlexTitle>
          <p
            className="mt-8 max-w-[22ch] text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.08]"
            style={{ fontVariationSettings: '"wdth" 100, "wght" 500' }}
          >
            Have something that should move? Tell me about it.
          </p>
          <p className="mt-10 text-title-large break-all select-all">{person.email}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button size="md" onClick={copyEmail}>
              <Icon name="content-copy" data-icon="inline-start" />
              Copy email
            </Button>
            <Button size="md" variant="outlined" className="border-on-primary-container/40 text-on-primary-container" render={<a href={`mailto:${person.email}`} />} nativeButton={false}>
              <Icon name="mail" data-icon="inline-start" />
              Open mail app
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-3" aria-label="Elsewhere">
            {person.socials.map((s) => (
              <li key={s.label}>
                <Button
                  size="md"
                  render={<a href={s.href} target="_blank" rel="noreferrer" />}
                  nativeButton={false}
                  className="border-black/10 pr-6 pl-5 text-title-medium hover:shadow-elevation-2"
                  style={{ backgroundColor: s.bg, color: s.fg }}
                >
                  <BrandIcon
                    icon={`simple-icons:${s.icon}`}
                    width={22}
                    height={22}
                    aria-hidden
                    className="transition-transform motion-spatial-fast group-hover/button:scale-115 group-hover/button:-rotate-12"
                  />
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </Button>
              </li>
            ))}
          </ul>
        </div>

        <form
          noValidate
          onSubmit={submit}
          className="flex flex-col gap-5 self-start rounded-[40px] bg-surface-container-lowest p-6 text-on-surface shadow-elevation-2 sm:p-9"
          aria-label="Send a message"
        >
          <TextField name="name" label="Your name" autoComplete="name" error={!!errors.name} errorText={errors.name} />
          <TextField
            name="email"
            type="email"
            label="Email"
            autoComplete="email"
            error={!!errors.email}
            errorText={errors.email}
          />
          <TextField
            name="message"
            label="What are you working on?"
            multiline
            rows={4}
            className="min-h-28"
            error={!!errors.message}
            errorText={errors.message}
            supportingText={errors.message ? undefined : "A few lines is plenty. I reply within two working days."}
          />
          <div className="mt-2 flex justify-end">
            <SendButton status={status} />
          </div>
        </form>
      </div>

      <footer className="wrap relative mt-28 flex flex-wrap items-center justify-between gap-4 text-body-medium text-on-primary-container/80">
        <p>
          © 2026 {person.first} {person.last}. Built with shadcn-m3e and Motion.
          <br />
          Sample content: the person, roles and projects on this page are placeholders.
        </p>
        <Button variant="text" size="sm" className="text-on-primary-container" render={<a href="#home" />} nativeButton={false}>
          <Icon name="keyboard-arrow-up" data-icon="inline-start" />
          Back to top
        </Button>
      </footer>
    </section>
  )
}
