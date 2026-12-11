# Double Mellow: Design Notes

How the site is meant to look and behave, and the checks every change goes through before it ships. The site sells design-led, user-centered work, so it has to *be* user-centered. A careless interaction here costs more credibility than a weak headline.

---

## 1. The system in one paragraph

A printed page with the construction showing. Heavy condensed display type (Barlow Condensed 800) set tight. A neutral grotesk for reading (Inter Tight). White paper, ink black, and a runway palette led by fuchsia: a break from tech colors. A visible 4-column grid runs through the header and hero, with print registration and crop marks. On top sits a sparse **sketch layer** of hand-drawn pen and marker marks. It bridges to the sketchnote style of the personal blog.

## 2. Tokens (see `src/index.css`)

| Token | Value | Use |
|---|---|---|
| `--ink` | `#111111` | Text, rules, dark bands |
| `--fuchsia` | `#c71585` | Accent: wordmark, numbers, kickers, primary buttons, CTA band. 5.4:1 on white; white on it passes. Replaced signal red (alarming) and terracotta (flat). The palette comes from runway color, not tech UI. |
| `--chart` | `#cfe03a` | Chartreuse: marker highlights, selection, pen marks on dark. Use it **behind** or **on dark**; never as text on white (1.5:1). |
| `--blue` | `#4b4cf0` | Cobalt band, white text only (5.9:1); chartreuse for pen marks |
| `--olive` | `#56632a` | Hover fill (white on it 6.5:1) |
| `--orange` | `#ff7300` | Mellow's color, matching the favicon. Used for the cat and as the "pen" for a few hand-drawn marks (the Bard and Gemini underline, the All essays arrow). Never for UI controls, text or fills: white on orange fails contrast. |
| `--grid` | `rgba(17,17,17,.13)` | Construction grid hairlines |

Rules:
- **No grey fields.** Structure comes from rules and color bands, not tinted panels.
- **Square corners.** The only round things are drawn marks and the cat.
- **No drop shadows on images.** A hard offset shadow reads as a black bar.

## 3. Type

- Display and headings: Barlow Condensed 800, line-height 0.8–0.88. Titles should feel *solid*.
- Body: Inter Tight, 18–22px, line-height ~1.45. If you squint, it's too small.
- Mono (Space Mono, 12px caps): annotation only, like grid labels and stat lines. Never for sentences.
- Keep the title-to-body ratio high. Section heads reach ~120px on desktop.
- **No orphans.** Headings use `text-wrap: balance`, paragraphs use `text-wrap: pretty`. Anything *styled* as a title but not marked up as a heading (a `<span>` in a link row, like the essay titles on Home or the service names) needs `className="text-balance"` added by hand. The global rule only reaches `h1`–`h6`. Use a non-breaking hyphen (`‑`) in compounds like "Design‑led" that must not split.

## 4. The sketch layer (`src/components/Sketch.tsx`)

The site is the typeset proof; the sketch layer is the designer's markup on it.

- `Marker`: a rough chartreuse swash behind a phrase. Where it wraps and lines overlap, the swashes darken like real highlighter ink, but the text always sits above every swash (`.marker-ink`).
- `Underline`: a loose two-pass pen line.
- `Circled`: an open loop around a word.
- `SketchArrow`: a curly arrow. Draw it big enough to read as a real pen stroke (96px wide next to "All essays"). At 64px it looked timid.

Guidelines:
- **One mark per moment.** Density goes up as the reader approaches Writing, the hand-off to the blog.
- Marks emphasize what the copy already emphasizes. Never decorate for its own sake.
- No handwriting fonts. The real lettering lives on the blog; a stock script would cheapen it.
- Marks draw on once when scrolled into view, and stay static under reduced motion.
- **The marks are a colored Sharpie.** That's where the human feel comes from: Sajid sketches with a colored Sharpie. Keep marks in accent colors with a confident, even stroke, like a real marker. Don't make them thin pencil lines.
- A link next to a mark should sit tight against it. The underline under "All essays →" is one unbroken fuchsia line: `text-decoration-skip-ink: none`, with the label and arrow wrapped in a single `<span>` so flex `gap` doesn't split it.

**Illustration:** no geometric shape compositions for now. The first attempt read as a direct copy of a Figma reference. Large illustrative moments need dedicated design time; don't improvise them in code.

## 5. Copy voice

- Lead with **design**. Sajid is a designer. Prefer "design research" over "research", "design partner" over "advisor", and "research and design problem" over "research and strategy problem".
- Every sentence must parse on its own. Read it out loud. If a sentence has no verb ("Twelve engagements across eighteen months, and the process…"), rewrite it.
- **No "this, not that" lines.** "I design with your team, not for it", "a decision, not a deck", "not just X, but Y", "X instead of Y", "I'm not a traditional consultant": this contrast shape is everywhere in AI-written copy and makes the site sound generated. Say what you do, plainly and positively, and let the reader draw the contrast.
- **Career facts:** 10 years designing digital products (not "AI products"), 6 of them at Google. Use these numbers everywhere.
- **Jazz is a personal interest, not a lesson.** It can appear on About and in essay tags. Drop "jazz taught me…" lines: they don't land with the collaborative-design pitch.
- Watch for internal notes leaking into page copy (e.g. "Goal: signal clear thinking…").
- **Hero tags: Co-design · Workshops · Working builds · Research.** Every tag has to fit the two-column grid on mobile ("Working software" and "Collaborative design" are too long there, so it's "Co-design"). "Research" goes last on purpose: it's on the menu, but it isn't the headline. (It was briefly "User insight".) "Prototyping" sounded dated. "Polished UI" was rejected because it implies late-stage polish, and the work starts at the kickoff.
- **Say "working software", not "prototypes".** "Prototype" sounds dated next to vibe-coded builds. The offer is something real people can use. Case studies and old essay titles keep their historical wording.
- **Headline: "With AI, we can build tools nobody uses faster than ever."** The irony makes the argument, and "we" puts Sajid among the builders instead of judging "most companies" from outside. The pen underline marks the problem, "nobody uses", and fuchsia carries the punchline, "faster than ever." A skimmer reading only the marked words still gets the whole joke. With both on "faster than ever", a skim read like AI hype. Rejected: "Even with AI, most companies…", because it implies AI was meant to fix adoption.
- **Positioning: collaborative design first; research comes in when it's needed.** Teams can already build; what they ship doesn't land. A research-first pitch sounds like "stop and study before you're allowed to build." Lead with designing together from the kickoff, quickly making the idea real, and putting it in front of the people it's for. Sajid is a designer who makes things work for people, and he knows when to learn from them.
- **The byline:** the hero standfirst reads "Collaborative product design, by Sajid Reshamwala". "AI" is said once above the fold, in the headline, where it names the moment. The standfirst describes the practice whatever the technology, so when AI stops being the story only the headline changes. It's a magazine dek plus a byline: Double Mellow is the brand, and the "by" says one real person does the work. Keep it. It's the most human line above the fold.

## 5a. Mellow the cat (`src/components/Mellow.tsx`)

Drawn from Sajid's own illustration (the orange cat on a striped scarf body), not invented.

- **Head:** wide flat crown with the ears at the corners, full cheeks tapering to a round chin. He's chubby, never narrow.
- **Eyes:** happy-squint arcs (∩).
- **Nose:** one small upturned curve. Not a "w"; that looked fussy.
- **Grin:** all teeth, edge to edge, with a big front pair. No orange gap below the teeth.
- **Whiskers:** three a side, drawn *over* the cheeks, not tucked behind the head.
- **Hover:** both eyes close into upturned curves (‿), like a contented smile, with a 3° head tilt. A single wink with a flat eye and a 6° tilt read as sly; Mellow should only ever look friendly.
- Color is `--orange` only, with a `#2b2b2b` outline.

## 5b. Making it more human (backlog)

Ideas for bringing in real people and places, in rough order of impact:
1. Workshop photos marked up with the Sharpie layer (circles, arrows, short notes).
2. Short silent workshop loops (hands on stickies, a whiteboard filling up) as texture.
3. Real artifacts, shown rough: sketchbook pages, journey maps, research walls.
4. Durham where the work happens (desk, café table, the ride over), not tourism-board drone shots.
5. Field photos from research locations, where they're shareable.
6. A few scanned words in Sajid's own Sharpie handwriting, used as SVGs. This is real handwriting, not a script font.
7. Mellow in more places: the 404 page, loading states, peeking from the edge of Writing.
8. A "Currently:" line, updated monthly.
9. A 60-second voice or video clip on About or Services.

---

## 6. HCI and Apple HIG scrub

Run this on every page before shipping. Each item is phrased as a check you can fail.

### Affordance and signifiers
- [ ] **Nothing decorative looks like a control.** No boxed ✕ (reads as *close*), no chevrons that don't expand, no pill shapes on non-buttons. Decorative marks are unboxed, thin and low-contrast.
- [ ] **Everything clickable looks clickable**, and everything that looks clickable is clickable. Whole rows that link show it on hover *and* have a visible arrow at rest.
- [ ] Links and buttons are distinct: buttons do things, links go places.
- [ ] External links say so visually (↗) and to screen readers ("opens in a new tab").

### Targets and layout
- [ ] Touch targets are at least **44×44pt** (HIG). This includes the hamburger, footer links and inline text links on mobile.
- [ ] Button labels are **optically centered**. `.btn-label-trim` trims to cap height; measure the space above and below the glyphs and confirm they match.
- [ ] No horizontal scroll at 320px wide.
- [ ] Line length for body text stays at or under ~70 characters.

### Legibility and contrast
- [ ] Body text is **4.5:1** minimum (WCAG AA). Large text (24px+, or 18.66px+ bold) is 3:1. Check red, every color band, and text over images.
- [ ] Body text is never under 16px; the default is 18px or more.
- [ ] Information never relies on color alone.

### Keyboard, focus and assistive tech
- [ ] Every interactive element has a **visible focus ring**: ink on light, white on dark (`data-on-dark`).
- [ ] "Skip to content" is the first tab stop.
- [ ] Tab order follows visual order.
- [ ] Menus announce state (`aria-expanded`), close on **Escape**, and return focus sensibly.
- [ ] The current page is marked with `aria-current="page"`.
- [ ] Decorative SVGs and glyph arrows (→ ↗) are `aria-hidden`. Meaningful images have real alt text.
- [ ] Highlight effects use `<span>`, not `<mark>`, unless the text really is a search hit.

### Motion and sound (HIG: *respect the user's settings*)
- [ ] `prefers-reduced-motion` turns off reveals, draw-ons and any looping motion.
- [ ] Nothing loops forever in peripheral vision.
- [ ] Content is never hidden behind an animation that hasn't fired. Reveals start from opacity 0 only when motion is allowed.
- [ ] **UI sounds** (`src/lib/soundEffects.ts`) are an intentional choice. Keep them subtle, never on page load, off on mobile, and consider a visible mute toggle. Unexpected audio is a common HIG complaint.

### Feedback and state
- [ ] Hover, active, focus and visited states exist for every control.
- [ ] Hover is never the only way to discover something; touch has no hover.
- [ ] Each page has a distinct `<title>`. *(Open: all routes currently share "sajidsan.com".)*

### Content
- [ ] Every sentence reads correctly out of context.
- [ ] No placeholder or internal text ships.
- [ ] Images have no baked-in letterboxing or borders. Crop the source file (e.g. `preview-cocreation-alt-clean.png`).

---

## 7. Scrub log

**2026-12-10: redesign pass**

| Issue | Fix |
|---|---|
| Boxed ✕ crosshair in the hero corner read as a close button | Replaced with an unboxed crop mark at 55% opacity |
| Red `#e8382b` was 4.17:1, failing AA for body text, and read as alarming | Replaced, first with terracotta, then with fuchsia `#c71585` (5.4:1) |
| No visible focus on nav links; no skip link | Global `:focus-visible` ring, white on dark sections; skip link added |
| Hamburger was 40px with no state announced | 44px; `aria-expanded`, `aria-controls`, Escape to close, dynamic label |
| Screen readers read "rightwards arrow" | Arrows wrapped in `aria-hidden`; new-tab hints added |
| Scroll reveals ignored reduced motion | `ScrollReveal` renders statically when reduced motion is on |
| `display:block` on shape SVGs overrode `hidden` classes, so a tile overlapped text on mobile | Shapes removed |
| Black bars baked into the Insight UX preview | Cropped copy of the image |
| Body text too small with loose leading | 18–22px at ~1.45 |
| Internal note on the Writing page | Removed |

**2026-12-10: polish pass**

| Issue | Fix |
|---|---|
| Mellow didn't match the source illustration: narrow head, "w" nose, gap under the teeth | Redrawn from the illustration (see 5a) |
| The wink read as sly | Both eyes close into smile curves; tilt halved |
| "All essays" underline broke at the arrow and skipped the "y"; 20px padding pushed the link away from the arrow | One span, `skip-ink: none`, `px-0`; arrow enlarged 64→96px |
| "Prototypes" sounded dated | "Working software" in the hero tags, hero paragraph and footer |
| Accent palette: terracotta and marigold | Fuchsia, chartreuse, olive (section 2) |

**Shipping:** pushing to `main` deploys sajidsan.com on Vercel. `localhost:5180` (`npm run dev`) is the live working copy. `localhost:4173` (`vite preview`) is a frozen build that only updates after `npm run build`, so it isn't staging.

**Still open**
- Per-route `<title>` and meta descriptions.
- Visible mute control for UI sounds, or make them opt-in.
- The case-study pages (`/coCreation`, `/relay`, …) inherit the tokens but haven't been scrubbed individually.
- The Services tagline still says "a working prototype in your hands"; decide whether it becomes "working software".
