# Design notes: "Juno Hartley" portfolio (placeholder persona)

Persona: a design engineer who designs and builds interfaces that move.
Job of the page: make a visitor want to play, then show the work, then make contacting easy.

## Big idea: shape-shifting
M3 Expressive's signature is its shape library and spring motion. The page leans on both:
every interactive surface can morph between library shapes (cookie, clover, sunny, burst, gem…),
and the visitor picks the site's color with shape swatches (M3 dynamic color from a seed).

## Tokens
- Color: M3 dynamic scheme (variant "vibrant") from a seed. Default seed Raspberry #B0275F.
  Visitor swatches: Raspberry #B0275F, Kelp #2E6B4F, Marigold #B8860B, Lagoon #00658F, Iris #5B4BC4.
  Roles used: surface / surface-container-*, primary(-container), tertiary(-container), inverse-surface.
- Type: Roboto Flex only (the M3E family). Emphasis is carried by the width and weight axes,
  not by colored or italic words. Hero letters range wdth 25–151, wght 200–1000.
- Shape: M3 corner scale from shadcn-m3e + clip-path morphs from its 35-shape library.
- Motion: Motion (motion/react) springs. One orchestrated load in the hero; everything else
  answers the visitor (hover, press, drag, filter, open). Reduced motion respected.

## Layout (left aligned, wide gutters)
```
HERO     Juno            (morphing shape, click to change)
         Hartley
         short line + [See projects] [Say hello]     color swatches
ABOUT    statement (large)        | bio + "right now" list
         EXPERIENCE: wavy rail that draws on scroll, years, expandable roles
PROJECTS filter chips → asymmetric grid (featured spans 2) → shared-element detail view
         TOOLBOX: chip groups you can drag and fling (they spring home)
CONTACT  inverse band, big line, text fields, send button morphs into loading indicator
NAV      M3E floating toolbar, bottom center, active section expands with its label
```
