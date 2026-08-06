# CSS cascade analysis — what the Gatsby site *actually* renders

Generated during Phase 0 of the Gatsby → Next 15 + Payload 3 port, from
`rz-codes.com/public/styles.8b3a531d5b241bfbaf44.css` (108,045 bytes, commit `ab703f0`).

**Why this file exists.** `gatsby build` emits **exactly one** stylesheet containing all 19
component CSS files concatenated and minified. Cross-file collisions are therefore resolved
by webpack's emit order, and **the winner is frequently not the file that owns the component**.
Next.js scopes CSS per route, so a file-by-file port silently changes what renders — with no
error, on pages nobody thinks to check.

Once the Gatsby build is gone, this analysis cannot be recreated. Treat it as the
specification for `src/styles/legacy.css`.

---

## 1. Selector collisions

Byte offsets are into the built stylesheet. CSS is last-wins **per property**, so several of
these produce a computed result that no single source file describes.

### `.hero-pattern` — 4 declarations, 3 survive minification

| # | Source | Declares |
|---|---|---|
| 1 | `AboutSection/AboutHero.css` @83099 | `background-image` (currentColor radial dots), `background-size: 80px 80px`, `background-position: 0 0, 40px 40px` |
| 2 | `ProjectsPageSection/ProjectsHero.css` @98166 | `background-image` (red/yellow radials), `background-size: 100px 100px` |
| 3 | `DesignsSection/DesignsHero.css` @99814 | `background-image` (purple `#9C92AC` SVG dots data-URI) |
| 4 | `templates/BlogArchive/BlogArchive.css` | byte-identical to #3 — cssnano deduped it |

**What actually renders on every page:**

```css
.hero-pattern {
  background-image: url("…%239C92AC… circle r=3 …");  /* from #3 */
  background-size: 100px 100px;                        /* from #2 — #3 never sets it */
  background-position: 0 0, 40px 40px;                 /* from #1 — nothing else sets it */
}
```

Purple dots, on a 100px tile, with a 40px diagonal offset. **No source file describes this.**
`/about` and `/projects` do not render their own patterns today.

### `.animate-fade-in` — 4 declarations

| Source | Declares |
|---|---|
| `AboutSection/ContactForm.css` @82963 | `fade-in .5s ease-out` |
| `AboutSection/AboutHero.css` @83382 | `fade-in .6s ease-out` |
| `ProjectsPageSection/ProjectsHero.css` @98416 | `fadeIn .8s ease-out` |
| `DesignsSection/DesignsHero.css` @99344 | `fade-in .6s ease-out forwards` |

**Winner: `animation: fade-in .6s ease-out forwards`.** Note the `forwards` — without it the
element snaps back to its `from` state. Note also that ProjectsHero's rule references
`fadeIn` (camelCase), a *different* keyframe; since that rule loses, **`@keyframes fadeIn` is
dead code** even though it survives into the bundle.

### `.animate-fade-in-up` — 2 declarations

| Source | Declares |
|---|---|
| `AboutSection/AboutHero.css` @83550 | `fade-in-up 1s ease-out .4s backwards` |
| `DesignsSection/DesignsHero.css` @84261 | `fade-in-up .6s ease-out forwards` |

**Winner: `animation: fade-in-up .6s ease-out forwards`.**

### `.animate-bounce` — Tailwind, then overridden

| Source | Declares |
|---|---|
| Tailwind utilities @28654 | `bounce 1s infinite` |
| `ProjectsPageSection/ProjectsHero.css` @98578 | `bounce 2s infinite` |

**Winner: `animation: bounce 2s infinite`, site-wide** — including on `/apps` and `/designs`,
which never import `ProjectsHero.css`.

### `.gis-project-card` — 2 declarations

| Source | Declares |
|---|---|
| `GISProjectsSection/GISProjectCard.css` @89580 | `animation: fadeInUp .6s ease-out forwards`, `transition: all .3s ease` |
| `ProjectsPageSection/AllGISProjects.css` @98887 | `animation: cardFadeIn .6s ease-out forwards`, `opacity: 0` |

**Computed:** `animation: cardFadeIn .6s ease-out forwards; transition: all .3s ease; opacity: 0`.
The `transition` survives from the losing file. `fadeInUp` never runs on this class.

### `.design-card` — 3 declarations

| Source | Declares |
|---|---|
| `GraphicsDesignsSection/DesignCard.css` @90370 | `animation: slideInScale .6s ease-out forwards`, `opacity: 0`, `overflow: hidden`, `position: relative` |
| `GraphicsDesignsSection/DesignCard.css:85` @91239 | `transition: all .3s cubic-bezier(.4,0,.2,1)` |
| `pages/designs.css` @92107 | `animation: cardFadeIn .5s ease-out forwards` |

**Computed:** `animation: cardFadeIn .5s ease-out forwards; opacity: 0; overflow: hidden;
position: relative; transition: all .3s cubic-bezier(.4,0,.2,1)`. `slideInScale` never runs.

### `.stat-card` — 1 declaration, 2 consumers

Defined only in `AppsSection/AppsHero.css` (`animation: fade-in-up .6s ease-out backwards;
transition: transform .3s ease, box-shadow .3s ease`) but **also used by `DesignsHero.js`**.
`/designs` gets the entrance animation and hover transition today purely because the sheet is
merged. Port per-file and `/designs` stat cards go static.

---

## 2. Keyframe collisions — the subtler half

Duplicate `@keyframes` **names** also collide, and only one body survives per name. This is
easy to miss because the class rules look fine.

### `@keyframes fade-in-up` — 3 bodies, different distances

| Source | Travel |
|---|---|
| `DesignsSection/DesignsHero.css:14` | `translateY(20px)` |
| `AppsSection/AppsHero.css:23` | `translateY(40px)` |
| `AboutSection/AboutHero.css:23` | `translateY(40px)` |

**Surviving body @84161: `translateY(20px)`.**

So today, every `.animate-fade-in-up` and `.stat-card` on `/about` and `/apps` travels **20px,
not the 40px their own stylesheet specifies**. A per-file port gives those pages a 40px
entrance — a real, visible change that looks like an improvement and is a regression against
"identical".

### `@keyframes bounce` — Tailwind's vs ProjectsHero's

| Source | Body |
|---|---|
| Tailwind | `translateY(-25%)` with `cubic-bezier(.8,0,1,1)` |
| `ProjectsHero.css:38` | `translateY(0/-10px)` **plus `translateX(-50%)`** |

**Surviving body @98463: ProjectsHero's.** The `translateX(-50%)` is doing horizontal centering
for an `absolute left-1/2` scroll indicator. Lose it and every `.animate-bounce` element on the
site jumps right by half its width.

### Single-body keyframes (safe)

`fade-in` @99078 (all three sources identical) · `cardFadeIn` @98958 · `fadeIn` @98371 (dead —
see above) · `blob`, `slideInScale`, `iconPulse`, `float-particle`, `gradient-shift`, `zoomIn`,
`rotation`, `pulse`, `fadeInUp` (unique to their files).

---

## 3. Rules that are global today by accident

Each of these lives in exactly one component stylesheet, and therefore applies **site-wide**
under Gatsby. Under Next they would apply only on the route that imports them. **Hoist all of
these into the root stylesheet explicitly.**

| Rule | Currently in | Consequence if scoped |
|---|---|---|
| `@media (prefers-reduced-motion: reduce) { * { animation-duration:.01ms!important; animation-iteration-count:1!important; transition-duration:.01ms!important } }` | `Hero.css:275` | **Five pages lose their reduced-motion escape hatch. Accessibility regression.** |
| `* { transition-property: background-color,border-color,color,fill,stroke; transition-timing-function: cubic-bezier(.4,0,.2,1); transition-duration: 150ms }` | `pages/designs.css:87` | Theme toggle and all colour transitions lose their easing on 6 pages |
| `::selection { background: rgba(220,38,38,.3) }` + `.dark ::selection { rgba(252,165,165,.3) }` | `Hero.css` | Text selection colour reverts to browser default off the homepage |
| `button:focus-visible, a:focus-visible { outline: 2px solid #dc2626; outline-offset: 4px }` + dark variants | `Hero.css` | **Keyboard focus rings disappear off the homepage. Accessibility regression.** |
| `@media print { .hero-container { … } .hero-animation { display:none } }` | `Hero.css` | Homepage-scoped anyway; harmless, but move it for consistency |

---

## 4. How to build `legacy.css`

Do **not** try to reproduce webpack's emit order — cssnano reorders and dedupes, so the byte
order above is not a simple file concatenation and is not reliably reproducible.

Instead, make the result deterministic:

1. Concatenate the 18 component stylesheets in a **documented, stable order** (alphabetical by
   path is fine — the order stops mattering after step 3).
2. **Do not include `layout/Layout/Layout.css`.** It is imported nowhere in the Gatsby app
   (`grep -rn "Layout.css" src/ gatsby-*.js` → no matches) and the built stylesheet contains
   zero occurrences of `112.5%` or `georgia`. Importing it would set an 18px root font and
   Georgia body text, rescaling every rem-based Tailwind size by 12.5%.
3. Append a **`/* --- CASCADE RESOLUTION --- */`** block that re-declares every colliding
   selector and keyframe from §1 and §2 with the computed winner, plus the hoisted globals
   from §3. This block is last, so it wins regardless of what precedes it.
4. Keep `p { font-size: 1rem !important }` from `global.css` **byte-for-byte**. It makes every
   `text-lg md:text-xl` paragraph render at 16px site-wide. It looks like a bug; it is
   load-bearing for parity. It will also override `@tailwindcss/typography`'s `prose` sizing
   once the About story becomes Lexical rich text.

### Acceptance checks

- Computed `<html>` `font-size` is **16px**; `body` `font-family` starts with **Poppins**.
- `.hero-pattern` computes to purple SVG / `100px 100px` / `0 0, 40px 40px` on `/about`,
  `/projects` **and** `/designs`.
- `.animate-fade-in-up` uses a **20px** travel on `/about` and `/apps`.
- `@keyframes bounce` includes `translateX(-50%)`.
- `prefers-reduced-motion` and `:focus-visible` outlines are honoured on **all** routes.

The `/* CASCADE RESOLUTION */` block is the only correct place to change any of this later.
Editing the concatenated component files will not have the effect you expect.
