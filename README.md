# Dr. Gagan Dental Care: website

Website for Dr. Gagan Dental Care, Jammu, built with Astro and Tailwind CSS. It's a static site with no server or database.

The research and planning are in `docs/analysis.md`, with a shareable version in `docs/analysis.html`.

## Run it

```
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs the finished site to dist/
```

## Pages

- `/`: Home: hero, **Book in 3 taps** WhatsApp widget, treatment explorer, why us, doctor, visit + map, FAQs
- `/treatments`: all 9 treatments on one page (jump bar, steps, aftercare, FAQs; links like `/treatments#dental-implants`)
- `/about`: doctor profile (`#doctor`), the clinic, technology & sterilisation (`#safety`)
- `/contact`: booking widget, map and hours, contact options, outstation patients (`#outstation`)

## Where to change things

| What | File |
|---|---|
| Phone, WhatsApp, address, hours, Google rating, map link, payments, parking | `src/data/clinic.ts` |
| Doctor name, qualifications, registration no., bio, education | `src/data/clinic.ts` (`doctors`) |
| Equipment and sterilisation steps | `src/data/clinic.ts` (`technology`, `sterilisationSteps`) |
| Treatment pages (text, steps, FAQs) | `src/data/treatments.ts` |
| "What brings you in?" concern groups | `src/data/treatments.ts` (`concerns`) |
| Photos | `src/data/photos.ts` |
| Colours (paper white, ink, deep spruce accent) and fonts (Newsreader + Instrument Sans) | `src/styles/global.css` (`@theme`) |
| Share image for WhatsApp and Facebook links | `scripts/og-image.svg`, then run `node scripts/make-og.mjs` |
| Live domain | `astro.config.mjs` (`site`) and `public/robots.txt` |

Details still set to `null` in `clinic.ts` (phone number on buttons, address, registration number, rating and so on) are hidden until you fill them in, so pages always look finished.

## Photos

The site currently uses **temporary free stock photos** from Unsplash (free to use, no attribution required). They are all listed in `src/data/photos.ts`. Before launch, replace them with the clinic's own photos, **especially the doctor photo**. Put the files in `public/images/` and change each value to a path such as `'/images/hero.jpg'`. Compress photos to under about 300 KB each.

## Rules followed (Dentists Code of Ethics 2014 / NDC advisory)

- No "best dentist" style claims.
- No patient testimonials or before/after photos. The site shows only the Google rating and a link to the reviews.
- No treatment prices. Each treatment page has a "Get an estimate on WhatsApp" button instead.

## Deploy

Connect the folder to Netlify or Vercel. Build command: `npm run build`, output folder: `dist`.
