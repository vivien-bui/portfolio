# Portfolio Design Concepts

Three distinct design directions for a Creative Strategist's portfolio, each built to solve the
same hard problem: **five case studies whose imagery actively clashes** —

| Case study | Dominant palette in imagery |
|---|---|
| Twisties Election | Election-poster red, canary yellow, kelly green |
| Vodka Cruiser × Brat Summer | Acid chartreuse / lime |
| SharkBeauty CryoGlow | Soft neutrals, blush pink, LED blue-violet glow |
| Australian Fashion Week | Polished purple / runway black *(note: no AFW imagery in repo yet)* |
| Doritos Coriander "Wash Your Mouth Out" | Saturated jungle green, black, red-orange |

Three different greens, a red/yellow scream, and a whisper of blush. No shared palette exists,
so each approach below imposes a **system** that neutralises imagery at rest and releases its
color deliberately — one project at a time.

---

## A note on Case Study 5 (Doritos Coriander, 2024)

The repo contains only imagery for this campaign, but the images are dense with embedded text —
award-board copy, OOH headlines, press headlines, and stats. That text has been extracted and is
used as first-class site content:

**Campaign narrative (from the award board / written entries):**
- Insight: 1 in 5 Australians carry olfactory genes that make coriander taste like soap.
- Idea: "Wash Your Mouth Out" — an ultra-limited run of 500 coriander-flavoured packs, launched
  with OOH placed next to soap retailers (Aesop, Lush), styling the chips as aromatic soap.
- Evolution: seeded mailers to influencers, stoking the "I Hate Coriander" Facebook page, and an
  unplanned eBay auction of the final pack.

**Pull-quotes lifted from the OOH creative (use verbatim as typographic elements):**
- "A soap tasting chip? Not a fable."
- "Boldly fragrant & indulgently soapy chips? Delush."
- "Deliciously fragrant… and indulgently soapy."
- Press: "Doritos has launched the most controversial chip in history…" (taste.com.au),
  "Doritos New Flavour That'll Divide The Nation" (KIIS 1065)

**Stats (from the results slides):**
430 pieces of earned media · 450M+ earned reach (target exceeded by 441M) · 95.7% brand mention
in headlines · 193k+ comments in 3 days · winning auction bid 400× pack price.

Each approach treats this extracted text differently (detailed per approach below), so the
Coriander page reads as a full strategic case study even though its source material is visual.

---

## Approach 1 — "Blur Dreamy" ★ (your preference)

**Feel:** Ethereal, luxurious, gallery-at-golden-hour. Content floats on frosted glass above a
slowly drifting field of warm light.

**Color:** Warm cream base (`#f7efe4`) under enormous, heavily blurred gradient blobs — apricot
`#ff9e6a`, honey `#ffd489`, peach `#ffb37c`, lilac `#b79ae8`, deep violet `#7d5fc4`. Ink is a
warm near-black `#2b2430`. No hard color edges anywhere; everything diffuses.

**Typography:** Fraunces (serif, optical sizing, soft swashy italics) for display; Plus Jakarta
Sans for body/UI. Display set large and airy (clamp 3–7rem), italics used for emotional words.

**UI/UX:** Glassmorphism cards (`backdrop-filter: blur + saturate`), 24–28px radii, hairline
white borders, fine film grain (SVG turbulence) over the whole canvas at ~6% opacity. Nav is a
floating glass pill.

**Animation:** Slow ambient drift of the gradient field (60–90s loops); scroll-triggered
blur-to-sharp reveals (elements arrive out-of-focus and settle into focus — the signature move);
frost-melt hovers on imagery; page transitions as a frosted wipe. All gated behind
`prefers-reduced-motion`.

**How it solves the clash:** Imagery at rest sits behind a *frosted veil* — desaturated to ~15%
color and overlaid with blurred glass tinted by the site's own warm gradient. Every thumbnail
therefore shares one temperature. On hover (or when a card is centered in the viewport on
touch), the frost melts and full campaign color floods in — but only ever one project at a time,
so the acid lime never sits next to the election red at full volume. Each project also emits an
"aura": its brand color blurred ~80px behind its card, which reads as soft light, not flat
color, and harmonises with the gradient field.

**Coriander text treatment:** The extracted OOH lines float as glass "clippings" — frosted quote
cards drifting at slight angles over the case study hero, as if the campaign's own words are
suspended in the haze. Stats render in Fraunces italic with a count-up on reveal.

**Assets:** `blur-dreamy/tokens.css`, `glass.css`, `animations.css`, `grain.svg`,
`demo.html` (open in a browser — uses real repo imagery).

---

## Approach 2 — "The Strategy Papers" (editorial / archive-minimal)

**Feel:** A private view of a strategist's flat files. Broadsheet meets gallery catalogue:
paper, ink, hairlines, figure numbers. The confidence of showing wildly colorful work in black
and white — like a Cannes annual.

**Color:** Paper `#f6f3ec`, ink `#16130f`, one accent only — vermilion `#d5401f` — used for
folios, underlines, and the "live" state. Campaign color is *editorial content*, not UI.

**Typography:** Playfair Display (or GT Sedona/Canela in production) for headlines set tight;
Inter for body; JetBrains Mono-style small caps for captions, folios, and data tables
("FIG. 03 — OOH ADJACENT TO SOAP RETAILERS").

**UI/UX:** Strict 12-column grid with visible hairline rules, numbered case studies (No.01–05),
tabular results sections like financial reports, generous margins, footnote-style metadata.

**Animation:** Restrained and typographic — masked line-by-line headline reveals, hairline rules
that draw themselves on scroll, images that develop from duotone to color like a print coming up
in the darkroom, a sticky chapter index that ticks as you pass each study.

**How it solves the clash:** All imagery is printed in *ink duotone* (grayscale + paper-tone
multiply) at rest, so the five palettes become one warm monochrome family. Full color appears
only inside dedicated full-bleed "Plates" — one image, one project, one moment, isolated by
paper-white margins so palettes never share a viewport. The clash is reframed as range: "the
work in colour" becomes a deliberate reveal, not a collision.

**Coriander text treatment:** The embedded copy is *typeset as transcription* — pull-quotes set
in Playfair with archival captions ("— OOH headline, Aesop-adjacent site, 2024"), and the press
headlines run as a wire-service column. The results become a typeset data table. Reads like
evidence in a dossier, which flatters the strategy.

**Assets:** `editorial/demo.html` (self-contained).

---

## Approach 3 — "Signal" (kinetic type / adaptive broadcast)

**Feel:** A control room for culture. Dark, confident, results-forward — giant kinetic
typography, live-feeling numbers, and a UI that *retunes itself to whichever campaign you're
watching*.

**Color:** Near-black studio `#0d0d10`, off-white type `#f2f0ea`, and **one live accent at a
time** — the accent is a CSS custom property that cross-fades (600ms) to the active project's
brand color as you scroll: Twisties yellow → Cruiser lime → CryoGlow blush → AFW violet →
Coriander green. The whole interface (links, rules, selection color, stat digits) rebroadcasts
the active campaign.

**Typography:** Archivo Black / Archivo Expanded for display (set huge, tracking tight), Space
Grotesk for UI and body. Numbers are the heroes: results set at viewport scale.

**UI/UX:** Full-height chapters per case study, a persistent "now playing" indicator, marquee
strips carrying campaign headlines, stats that count up on entry, horizontal media rails inside
each chapter.

**Animation:** Kinetic type (marquees, split-flap-style word swaps in the hero), scroll-driven
accent cross-fades, count-up metrics, media rails that ease horizontally on scroll. Deliberate,
weighty easing — broadcast, not chaos. Reduced-motion collapses marquees to static rows.

**How it solves the clash:** Two mechanisms. (1) The near-black canvas is the great neutraliser —
every palette reads as *glow* against it, the way mismatched neon signs still feel coherent at
night. (2) Only one project's color is ever "on air": imagery outside the active chapter idles
in grayscale and wakes to full color as its chapter takes focus, so palettes are separated in
time rather than space.

**Coriander text treatment:** The embedded copy becomes the kinetic script itself — "A SOAP
TASTING CHIP? NOT A FABLE." runs as the chapter's marquee, press headlines tick across a news
strip, and the 400× auction stat gets the viewport-scale count-up. The imagery's voice becomes
the interface's voice.

**Assets:** `kinetic/demo.html` (self-contained).

---

## Recommendation & next steps

"Blur Dreamy" is the right lead for contract roles across top-tier agencies: it's distinctive
and personal without imposing an ideology on the work (brutalist/editorial systems can fight
certain clients' brands; frost flatters all of them). The frost-melt interaction also gives
every case study the same premium entrance regardless of how loud its imagery is.

Suggested build order:
1. Wire `blur-dreamy/tokens.css` + `glass.css` + `animations.css` into the existing Vite/React
   app (`src/index.css` already uses Fraunces + Plus Jakarta Sans — the type system is compatible).
2. Add the Coriander case study to `src/data/cases.js` using the extracted text above.
3. Source Australian Fashion Week imagery (the repo currently has none) or shoot the gap with a
   typographic hero in the meantime.
4. Port the frost-veil card and blur-reveal into `CaseStudyCard` / `CaseStudies` components.
