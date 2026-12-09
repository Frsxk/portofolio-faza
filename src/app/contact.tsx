import { Icon as BrandIcon } from "@iconify/react/offline"

import { Button } from "@/components/m3e/button"
import { Icon } from "@/components/m3e/icon"
import { Shape } from "@/components/m3e/shape"
import { TextField } from "@/components/m3e/text-field"
import { toast } from "@/components/m3e/toast"
import brandIcons from "./brand-icons"
import { registerIcons } from "@/components/m3e/icon"
import { person } from "./data"

import { FlexTitle } from "./flex-title"

registerIcons(brandIcons)

export function Contact() {
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(person.email)
      toast.add({ title: "Email copied", description: person.email, type: "success" })
    } catch {
      toast.add({ title: "Couldn’t copy email", description: "Select the address to copy it manually.", type: "error" })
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
            Want to work together or talk about a project? Get in touch.
          </p>
          <p className="mt-10 text-title-large break-all select-all">{person.email}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button size="md" onClick={copyEmail}>
              <Icon name="content-copy" data-icon="inline-start" />
              Copy email
            </Button>
            <Button
              size="md"
              variant="outlined"
              className="border-on-primary-container/40 text-on-primary-container"
              render={<a href={`mailto:${person.email}`} />}
              role="link"
              nativeButton={false}
            >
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
                  role="link" nativeButton={false}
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
          action={person.contactForm}
          method="post"
          className="flex flex-col gap-5 self-start rounded-[40px] bg-surface-container-lowest p-6 text-on-surface shadow-elevation-2 sm:p-9"
          aria-label="Send a message"
        >
          <TextField name="name" label="Your name" autoComplete="name" required />
          <TextField name="email" type="email" label="Email" autoComplete="email" required />
          <TextField name="_subject" label="Subject" required />
          <TextField
            name="message"
            label="Message"
            multiline
            rows={4}
            className="min-h-28"
            supportingText="I usually reply within 24 hours."
            required
          />
          <input type="hidden" name="_next" value={person.contactReturn} />
          <input type="hidden" name="_captcha" value="false" />
          <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
          <div className="mt-2 flex justify-end">
            <Button type="submit" size="lg">
              Send message
              <Icon name="send" data-icon="inline-end" />
            </Button>
          </div>
        </form>
      </div>

      <footer className="wrap relative mt-28 flex flex-wrap items-center justify-between gap-4 text-body-medium text-on-primary-container/80">
        <p>
          © {new Date().getFullYear()} {person.name}
        </p>
        <Button variant="text" size="sm" className="text-on-primary-container" render={<a href="#home" />} role="link" nativeButton={false}>
          <Icon name="keyboard-arrow-up" data-icon="inline-start" />
          Back to top
        </Button>
      </footer>
    </section>
  )
}
