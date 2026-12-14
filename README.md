# Psi Moments: dog photographer landing page (demo)

> **Archived.** This repository is read-only. I took the live demo (`adrianlis.mtrybula.com`) down, but you can still find the project in my portfolio at [mtrybula.com/portfolio](https://mtrybula.com/portfolio).

This is a one-page site for "Psi Moments", the studio of Adrian Lis, a dog photographer in Warsaw who doesn't exist.
I made up the photographer, the testimonials, the prices, and the dates. Nobody ever paid for this site. I built it for my portfolio.
The copy is in Polish, because I imagined a Polish client selling to Polish dog owners.

Thinking about a site for your own business? Jump to [Need a site like this?](#need-a-site-like-this)

## What it is and why I built it

I wanted something small that still looked like a real job for a small business. The question I was working on: how do you get someone from "nice photos" to "I'm booking a session"?

The page has two halves. In the first (Hero → Portfolio → Testimonials) the photos do the talking and the layout is looser, because that part is about trust. The second (Process → Packages → FAQ → Final CTA) is calm and easy to scan. By then the visitor has questions about price and what happens next, and the page answers them.

### Booking

Every CTA opens the same three-step modal: package, then date and time of day, then contact details. If you click the button on a specific package card, the modal starts at step 2 with that package already picked. The form doesn't send anything, and the modal tells you so.

### Performance

Astro generates the whole site as static HTML. React loads only for the booking modal, its trigger buttons, and the FAQ accordion, hydrated with `client:idle` or `client:visible`. The mobile menu, the cookie banner, and the scroll-reveal animation are small plain JavaScript scripts. `astro:assets` turns the photos into responsive WebP at build time.

### Accessibility

I aimed for WCAG 2.1 AA. I checked the palette for contrast and added a skip link. You can use the whole page from the keyboard: the modal traps focus and closes on Escape, and the mobile menu reports its state through ARIA. With `prefers-reduced-motion: reduce` turned on, every animation stops.

## Need a site like this?

The client here is a photographer, but the same setup fits anyone who sells a service and needs people to get in touch: a groomer, a dog trainer, a physiotherapist, a small studio. The page shows your work, answers the questions people ask before they book, and keeps a booking button within reach wherever someone might make up their mind.

When I build a site like this for you, you get:

- a page that opens fast on a phone, because most of it is plain HTML
- sections arranged around one goal, whether that's a booking, a call, or an enquiry
- content kept in simple data files, so changing a price or an FAQ answer means editing one file
- accessibility I check while building, against WCAG 2.1 AA

Want to talk about your project? See more of my work and get in touch at [mtrybula.com](https://mtrybula.com).

## Tech stack

- [Astro 7](https://astro.build) (static output, island architecture)
- React 19 for interactive islands, state shared via [nanostores](https://github.com/nanostores/nanostores)
- Tailwind CSS v4 (`@tailwindcss/vite`) with a custom "Warm Film" palette in `src/styles/global.css`
- shadcn/ui components on top of Base UI, icons from lucide-react
- Zod for booking data types
- Fraunces + Manrope fonts (self-hosted via Fontsource)
- `@astrojs/sitemap`, TypeScript in strict mode

## Running it locally

You need Node.js 24.22.1 or newer (it's in `engines` in `package.json`) and npm. You don't need a `.env` file or a backend.

```sh
git clone <this repository>
cd dog-photographer-demo
npm install
npm run dev        # http://localhost:4321
```

Other scripts:

| Command           | What it does                                   |
| :---------------- | :--------------------------------------------- |
| `npm run build`   | Builds the static site into `./dist/`          |
| `npm run preview` | Serves the production build locally            |
| `npm run astro`   | Astro CLI, e.g. `npm run astro check`          |

## Where to look in the code

```text
src/
├── pages/index.astro        # Page composition: section order lives here
├── layouts/BaseLayout.astro # <head>, meta tags, fonts, scroll-reveal script
├── components/
│   ├── sections/            # One component per page section (Hero, Portfolio, Packages, Faq…)
│   ├── BookingModal.tsx     # Three-step booking form (React island)
│   ├── BookingTrigger.tsx   # CTA buttons that open the modal
│   ├── CookieBanner.astro
│   └── ui/                  # shadcn/ui primitives
├── stores/booking.ts        # Modal open state + preselected package (nanostores)
├── data/                    # All copy and content: packages, FAQ, testimonials, process steps
├── lib/booking-schema.ts    # Booking types and generated demo dates
└── styles/global.css        # Tailwind setup, design tokens, animations
```

All the text lives in `src/data/` as typed objects. To change a price or an FAQ answer, edit that file and leave the components alone.

## Credits

Most of the portfolio photos are from [Unsplash](https://unsplash.com). Each `*-unsplash.jpg` file in `src/assets/images/` has its author's name in the file name.
