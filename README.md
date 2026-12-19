# Nama Ooru Events — cinematic website

React + Vite + TypeScript, GSAP ScrollTrigger, Lenis smooth scrolling, Lucide icons.
Fonts: Cormorant Garamond (headings) + Manrope (body), bundled locally.

## Run it

```bash
npm install
npm run dev        # local development at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## The signature experience

`src/components/journey/` — one pinned stage that is re-dressed scene by scene as you scroll:

| Scene | Transition into the next |
|---|---|
| 1 Wedding mandapam | Garlands lift away, pillars part, petals gust up; cake, hoop and balloons rise on the same stage |
| 2 Birthday | Balloons float out of frame, cake sinks; LED wall tiles flip up, truss & podium arrive |
| 3 Corporate | LED tiles turn over and become a traditional temple backdrop; thoranam, banana trees, lamps, pongal pot, kolam draws itself |
| 4 Cultural | Camera pushes into the mandala and an iris opens into a family home |
| 5 Family | Final chapter; holds, then hands off to the rest of the site |

* Timeline: `src/animations/journeyTimeline.ts` (scroll length, timing and every transition)
* Opening curtain: `src/animations/intro.ts`
* Scene artwork (layered SVG props drawn in a 1600×1000 stage space): `src/components/journey/art/`
* Particles (petals → confetti → dust → embers → fireflies): `ParticleField.tsx`
* Mobile uses a shorter scroll, fewer particles and a re-framed stage. `prefers-reduced-motion` skips the curtain, particles, smooth scrolling and ambient loops.

## Replacing placeholders (all marked PLACEHOLDER in code)

| What | Where |
|---|---|
| Email, map embed, socials (phone, WhatsApp and address are real) | `src/content/site.ts` (set `detailsArePlaceholders: false` when done) |
| Logo | `src/components/ui/Logo.tsx`, favicon in `public/media/brand/` |
| Scene photos (optional, replaces that scene's illustration) | put files in `public/media/scenes/`, reference them in `src/content/media.ts` |
| Service photos | `public/media/services/` + `image` field in `src/content/services.ts` |
| Testimonials | `src/content/testimonials.ts` (set `testimonialsArePlaceholders = false`) |
| Scene copy | `src/content/scenes.ts` |

## Enquiry form

Front-end only, no backend. Validation is client-side (`src/lib/enquiry.ts`). On submit the form opens WhatsApp with every
detail pre-filled (email is offered as an alternative); the visitor sends it from their own app. Nothing is stored or posted
to a server, and no environment variables are needed.
