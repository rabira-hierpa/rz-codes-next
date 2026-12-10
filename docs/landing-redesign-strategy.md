# Landing Page Redesign Strategy

Home page of rz-codes.com. The audience is HR managers, technical hiring leads and startup founders. The goal is an interview or a product/client enquiry.

**Status:** built in this repo.
- Copy: `src/content/landing.ts` and `src/content/site.ts`
- Sections: `src/components/landing/`
- Page: `src/app/(frontend)/page.tsx`
- Shared header, footer and contact hub: `src/components/layout/` and `src/components/sections/AboutSection/ContactForm.tsx`

**Sourcing rule:** every fact on the page comes from `scripts/seed-data/*.json` or a live public source (dandii.app, the Dandii GitHub repo, 16cities.netlify.app).
- No testimonials, counters or clients that do not exist.
- Copy uses no en or em dashes; an e2e test guards this.

## 1. Core Value Proposition

- **Positioning, in the H1:** "Rabra Hierpa / Senior Software Engineer: I build map-heavy web apps end to end."
  - One role, one niche and one outcome, framed around software engineering and shipped products rather than GIS analysis.
  - The H1 also carries the name and title, so search engines and screen readers get them first.
- **Proof line:** "Shipping TypeScript, React and Next.js applications since 2017, from real-time 3D map platforms to AI-assisted spatial tools in Abu Dhabi."
  - Gives the stack, product scope, tenure, current focus and city in 20 words.
- **Three pillars, each backed on the page:**

| Pillar | Evidence on the page |
|---|---|
| Product & software engineering | Senior Software Engineer titles at Softpositive, Excellerent and Teknika; Dandii, a live full-stack Next.js + PostgreSQL product with public code |
| Map-heavy web applications | SoundSite (3D acoustic impact modeling on Mapbox), Dandii (447-route live GTFS transit app), SoundSurfer (visual spatial modeling SaaS), and WRI's 16-city React + Mapbox transit explorer |
| Cloud, backend & applied AI | NestJS/PostgreSQL/Prisma/Redis APIs, BigQuery & Cloud Functions pipelines, LLM agent workflows in ESRI mapping, and the open-source MRH-ViT PyTorch model (82.87% accuracy) |

- **For HR:** the first screen answers who, what level, which specialty, where and since when, in plain words. Recognizable employers (WRI, Ethiopian Airlines) sit directly below.
- **For technical leads:** a narrow niche plus artifacts they can check: live apps, code, the thesis PDF, and the stack for each project.
- **Deliberately dropped:**
  - the old three-way identity (GIS specialist, full-stack developer, graphic designer)
  - inflated counters
  - anything without a source

## 2. Structural Layout & Wireframe Logic

Desktop (1440px; content max width 1152px):
```
+------------------------------------------------------------------------------+
| (logo) Rz Codes      Blog Projects Apps Designs My Journey About [Get in touch]|  sticky 64px
+------------------------------------------------------------------------------+
| Rabra Hierpa / Senior Frontend Engineer      +-----------------------------+ |
| I build web products that make               |  Addis Ababa minibus taxi   | |
| spatial data usable.                         |  network map (real work)    | |
| Proof line (20 words)                        +-----------------------------+ |
| [Get in touch ->]  [See selected work]       caption: which I digitized ...  |  hero 7/5
+------------------------------------------------------------------------------+
|                    Software and maps built for                               |
|   WRI   Ethiopian Airlines   Softpositive   Excellerent   Teknika   ICG      |  first viewport
+------------------------------------------------------------------------------+
| Selected work                                                                |
| +------------------------+---------------------------------------------------+|
| | 16-city study map      | context / title / summary                         ||
| | (contain, uncropped)   | My role | Result     stack chips    live app ->    ||
| +------------------------+---------------------------------------------------+|
| +-------------------------------------+ +------------------------------------+|
| | MRH-ViT results 82.87% 87.47% 950K  | | Dandii home page screenshot        ||
| | Locust model: summary, role, result | | summary, role, result, chips       ||
| | thesis (PDF) ->  code ->            | | open Dandii ->  code ->            ||
| +-------------------------------------+ +------------------------------------+|
| All apps ->   All map projects ->                                            |
+------------------------------------------------------------------------------+
| Core skills (sticky)    | Frontend | Maps and GIS | Data and AI | Backend    |
+------------------------------------------------------------------------------+
| Experience (sticky)     | period | title, org, place, one line   (6 roles)   |
| Full career history ->  | also: Teknika, Integration Consulting Group      |
|                         | Education: MSc, Addis Ababa University           |
+------------------------------------------------------------------------------+
| Let's work together                    | Send a message                      |
| Book a 30-minute call (Calendly)       | Name        Email                   |
| Email ................ [Copy]          | Subject                             |
| LinkedIn, GitHub                       | Message                             |
| Based in Abu Dhabi, UAE (UTC+4)        | [Send message]  status / alert      |
+------------------------------------------------------------------------------+
| Brand | Quick links | Explore | Elsewhere            (c) line, About, Blog   |
+------------------------------------------------------------------------------+
```

Mobile (390px): one column in the same order.
- The header keeps "Get in touch" visible next to the menu button.
- The hero image follows the CTAs.
- Media frames sit above the text on each card.
- The experience period sits above each role.
- The contact channels come before the form.

Section logic:

| Section | For HR | For technical leads |
|---|---|---|
| Header | "Get in touch" on every page and at every width; the target section exists in every page's footer | Familiar nav, with the active page underlined |
| Hero | Role, level, specialty, tenure and city with no jargon | The real map, plus a caption stating his part in it ("which I digitized in QGIS and Python"), signals GIS depth beyond UI work |
| Proof strip | Recognizable employers in the first viewport | Range across a research NGO, an airline, product companies and consultancies |
| Selected work | Every case answers the same questions in the same order (what it is, my role, the result), so cases compare at a glance | Stack chips, live apps, code, thesis |
| Core skills | Keyword groups that match job descriptions | Concrete tools grouped by where they are used |
| Experience | A CV on the page: titles, employers, dates, places, education | Scope per role (CI/CD, load testing, Deck.gl and Kepler.gl, ESRI) |
| Contact | Three ways in: book a call, copy the email, or send the form | Direct email and GitHub, no gatekeeping |

## 3. Visual Identity & Brand Guidelines

- **Palette.** Contrast is measured against the page background:

| Role | Light | Dark | Contrast (light / dark) |
|---|---|---|---|
| Page background | #f3f3f3 | #1a1a1a | n/a |
| Cards | #ffffff | white at 4% | n/a |
| Ink (headings, labels) | #171717 | #f5f5f5 | 16.2:1 / 16.0:1 |
| Muted text | #525252 | #a3a3a3 | 7.0:1 / 6.9:1 |
| Accent text (links) | #b91c1c | #f87171 | 5.8:1 / 6.3:1 |
| Primary button | white on #dc2626 | white on #dc2626 | 4.8:1 |
| Field border | #737373 | #737373 | 4.7:1 on white |
| Focus ring | #dc2626, solid | #f87171, solid | 4.8:1 / 6.3:1 |

- **Colour rules:**
  - Brand red is the only accent, used for calls to action, links and focus.
  - The theme toggle is neutral so it never competes with the CTA.
  - No gradients, glows or emoji.
- **Typography:**
  - Geist for text and Geist Mono for labels, dates, metrics and stack chips.
  - Both are self-hosted through `next/font`, so there is no render-blocking font request.
  - Headings are semibold with tight tracking.
  - Body text is 16 to 18px with relaxed line height.
- **Layout:**
  - One 1152px container and one left edge, shared by the header, the sections and the footer.
  - Section rhythm: split hero, then a centred strip, a feature card plus a 2-up grid, two sticky-heading ledgers (skills, experience), and a split contact block.
- **Shape:**
  - Containers and media are 12px (`rounded-xl`), buttons and fields 8px (`rounded-lg`), chips 6px (`rounded-md`).
  - Hairline borders, no drop shadows on content.
- **Imagery:**
  - Real work only: the Addis Ababa taxi network map, the 16-city study map, a current Dandii capture, and employer logos.
  - Logos are re-inked to one neutral colour in both themes with CSS filters (three treatments, chosen by how each file is drawn).
  - No stock photos or illustrations, and no headshot until the owner supplies one.
- **Motion:**
  - Near-static: a scroll-linked fade on cards in browsers that support scroll timelines, colour transitions on hover, and smooth in-page scrolling.
  - Reduced motion turns off the fade and the smooth scrolling. The fade is also screen-only, so printing never shows blank cards.

## 4. Conversion Optimization Tactics for HR/Tech Leads

- **One action, one label:**
  - "Get in touch" appears in the sticky header and in the hero. Both go to `#contact`, which every page renders in its footer.
  - "See selected work" is the only secondary action.
- **Low-friction contact:**
  - Calendly booking for people who prefer a call.
  - One-click email copy for webmail users, with a fallback for browsers that block the clipboard, plus a mailto link.
  - Four fields with autofill. Inputs use 16px text so iOS does not zoom on focus.
  - Placeholders say what to include ("What are you hiring for, or what are you building?").
  - A failed send raises an alert that offers the email address as a link.
- **Comparable proof:**
  - Each case study uses the same skeleton: context, title, summary, My role, Result, stack chips, then links.
  - Results come only from source data (82.87% accuracy, 6.4% better than the previous best, 447 routes, a 75% lower failure rate).
- **Trust without testimonials:**
  - Named employers and verifiable links: live apps, public code, the thesis PDF.
  - Profile links carry `rel="me"`.
  - Person structured data (name, job title, alumni, location, skills) for search.
- **Forwardable:**
  - Print to PDF gives a clean, CV-like document. The header, buttons, theme toggle, form and footer navigation are hidden; section headings stay with their first card; cards and roles do not split across pages.
  - Recruiters can also forward the page URL or the LinkedIn profile.
- **Measure next:** add privacy-friendly events for hero CTA clicks, Calendly clicks, email copies and successful form sends, then compare the hero variants against those events.
- **Edge cases:**
  - **Complex projects for non-technical HR:**
    - Summary, role and result lines are written for non-engineers. Tool names (Conveyal, GTFS, Prisma) live only in the mono stack chips.
    - Recall is restated as "9 in 10 recorded locust sightings".
    - Each project says what it is for before saying how it works.
  - **Confidential current employer:** shown as "Confidential employer, Abu Dhabi, UAE". There is no logo and no `worksFor` in the structured data; past employers carry the credibility.
  - **No CV yet:** the Experience section works as the on-page CV and links to the full career history. When a PDF exists, add "Download CV" as the secondary hero action. That is one label swap with no layout change.
  - **No testimonials yet:** no placeholder quotes. Add a quote block only when real, attributable quotes exist.
  - **Mobile recruiters:** the CTA stays in the sticky header, there is no horizontal scroll at 375px, and the theme toggle never covers footer links.
  - **Dark mode:** every text and control pair passes in both themes; logos re-ink through CSS filters.
  - **Slow networks:**
    - The page is static with hourly revalidation, and the sections ship no client JavaScript.
    - The hero image is a local WebP with a blur placeholder and responsive sizes.
    - Images below the fold lazy-load.
  - **Data outage:** if Payload cannot be reached, the logo strip is left out and the page still builds.
  - **Time zones:** the contact block states "Based in Abu Dhabi, UAE (UTC+4)".

## Open items for the owner

- **Reseed the work history:** the seed file now says 16 cities for the 2024 WRI role, but the local database (read by /my-journey) still says 10 until it is reseeded.
- **Availability:** add one line under the hero if you are open to roles, contract work or relocation.
- **CV and headshot:** supply a PDF and a photo if you want them on the page.
- **Dandii wording:** the copy says you built it end to end. The repo history backs this (188 of 189 commits). Soften the wording if others contributed outside Git.
- **Overlapping dates:** add months to the overlapping 2022 roles (Softpositive, Excellerent, Teknika).
- **Calendly:** confirm the booking link is still live.
- **Dandii on /apps:** `apps.json` still shows the old Menged screenshot there.
