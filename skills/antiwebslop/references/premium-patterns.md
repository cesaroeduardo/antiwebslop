# Premium patterns

The [anti-pattern catalog](anti-patterns.md) says what not to ship. This file is the other half:
patterns worth reaching for. Each one is stated inside this skill's own rules
([craft](craft.md), [dials](dials.md), anti-patterns). Where a source's version breaks one of
those rules, the entry keeps the idea and drops or restates the parameter; if the idea itself
breaks a rule, it goes to "Considered and rejected" below.

Recommend **one signature pattern per page plus 2–4 quiet supporting ones** in the report, and never let two compete
for the same viewport. Check every entry's **Slop risk** line before you name it. Do not implement or ship them.

Proof and announcement elements (funding badges, avatar rows, logo strips, testimonials, stats,
labels, product shots) are not banned; invented or careless ones are. In the report, recommend a repair
instead of deletion: see [repair-not-remove.md](repair-not-remove.md). Do not edit the page.

## Intake

Eduardo sends references: a URL, a screenshot, or both, usually from a gallery such as
[Awwwards](https://www.awwwards.com/), Curated Design, Recent Design, Inspora or Design Spells.
A reference is one live site or page; a library, skill or course goes under "Sources (inbox)"
instead. Every reference enters as `saved` and moves through the same states as a source (see
Vetting below): read the live page (`analyzed`), pull out the pattern and check it against the
rules (`mined`), then write a numbered candidate entry citing the reference id (`candidate`).

Aim new references at the gaps in [pattern-map.md](pattern-map.md): a reference earns its place
when it shows a correct alternative to an anti-pattern that has none yet.

**Captured per reference:**

- **id:** `R<n>-<slug>`, e.g. `R1-studio-name-work`; the slug is the site name and page, kebab-case.
- **URL:** the live page, not the gallery listing (keep the gallery link in **source** if useful).
- **Source gallery:** where it was found (Awwwards, Curated Design, Recent Design, Inspora, Design Spells, other).
- **Date:** the day it was saved (`YYYY-MM-DD`).
- **Surface type:** landing, product marketing, portfolio, editorial, e-commerce, docs, dashboard or app UI.
- **What's good:** one plain sentence naming the move, not the vibe ("the case-study list is a
  plain index; hovering a row swaps the image on the right").
- **Replaces:** the anti-pattern numbers this reference shows a correct alternative to.
- **Clash check:** every anti-pattern the page itself commits, with the result: `clear`,
  `kept with caveat` (the move is good, the page also ships #N; the entry drops that part), or
  `rejected` (the move itself is the anti-pattern; log it under "Considered and rejected").
- **Status:** `saved` on arrival, then `analyzed`, `mined`, `candidate`, `vetted`.

**Screenshots stay out of the repo.** Gallery screenshots and site imagery are third-party
copyright. Keep them privately outside the repo (on the box: `/workspace/premium-refs/<id>/`,
with a `notes.md`). The repo keeps only the URL and a written description in our own words; it
never copies the site's code, copy or assets. Describe the pattern well enough that it can be
built without the image.

### Reference inbox

| id | URL | Source gallery | Date | Surface | What's good | Replaces | Clash check | Status |
|---|---|---|---|---|---|---|---|---|
| R1-beacon-home | <https://www.beaconholdings.com/> | screenshot, gallery unknown | 2026-10-30 | landing | A flat two-colour brand system (off-white ground, one saturated red) with the wordmark set huge at the base of the hero, bleeding off the edge, so the logo is the hero's main shape. | #1, #5, #13, #14 | kept with caveat: off-white ground sits near #5 (accent is pure red, not terracotta); the wordmark passes #34's size cap only because it is the logo itself | analyzed |
| R2-quantinium-home | <https://quantinium.cc/> (hero copy since changed) | screenshot, gallery unknown | 2026-10-30 | landing | A short metadata line across the top and copy pinned to the corners around one central object, followed by feature cards drawn in one consistent line-illustration style instead of icon tiles. | #14, #16, #43 | kept with caveat: cards sit inside a rounded container (#10, drop the container); the particle sphere is close to #68 | analyzed |
| R3-rulebase-home | <https://rulebase.co/> (hero since changed) | screenshot, gallery unknown | 2026-10-30 | product marketing | The hero's main visual is a large real product screen with believable report content (counts, severity split, findings, tabs), not a mockup. | #13, #42 | kept with caveat: generic 'Get Started' (#21); the painterly landscape behind it must be commissioned art, not a generic AI landscape (#68) | analyzed |
| R4-arantxa-barcia-home | <https://www.arantxabarcia.com/> | screenshot, gallery unknown | 2026-10-30 | portfolio | The person's full name set large as the identity, role and city in small mono caps, and a real portrait cropped by the fold so the next section is implied without a scroll cue. | #23, #39, #68 | kept with caveat: #44 italic serif display; allowed here only because it is the name itself, not an accent word (#59 does not apply) | analyzed |
| R5-metricra-agent-crew | <https://motionsites.org/prompts/agent-crew> (prompt template; Metricra is its fictional brand) | MotionSites | 2026-10-30 | landing | One hand-drawn concept illustration makes the product idea literal (the AI agents are passengers in an airplane's windows, one picked out in the accent colour) instead of a dashboard or 3D asset. | #42, #68 | kept with caveat: handwritten eyebrow above the headline (#24); a sold prompt template, so check the result does not join #61 monoculture | analyzed |
| R6-wegonorth-home | <https://wegonorth.co.uk/> (hero since changed) | screenshot, gallery unknown | 2026-10-30 | landing | The headline is split left and right around one central visual, and the secondary action is a real contact email printed in the hero. | #8, #21 | kept with caveat: trailing-period wordmark (#36); faint perspective grid (#46, #60); corner-bracket CTA styling | analyzed |
| R7-frostbreak-home | unknown (screenshot only) | screenshot, gallery unknown | 2026-10-30 | landing | One hero asset that literally acts out the brand claim (a shattered form held together behind 'hard to break'). | #68 | kept with caveat: 'SCROLL' cue (#39); particles over the subhead hurt legibility; textured headline fill near #2; a CGI shatter can itself become #68 | analyzed |
| R8-stacker-home | <https://www.stackerhq.com/> (2025 version; page since changed) | screenshot, gallery unknown | 2026-10-30 | product marketing | A long statement paragraph that fills from muted to ink as you scroll (already candidate 4, Scroll-paced statement reveal). | #9 | kept with caveat: blue gradient glow (#1); 'effortlessly' (#20); '+88,500 teams' unsourced (#22); faded logo strip (#22, #29); tilted UI shot (#42 unless real) | analyzed |
| R9-mindcloud-home | <https://mindcloud.co/> | screenshot, gallery unknown | 2026-10-30 | landing | A prompt box is the hero's primary action, and the proof line is a checkable ranking (an Inc. 5000 position with a 'Read more' link). | #21, #22 | kept with caveat: gradient glow background (#1, #47); pill above the headline (#12, #24, repair rather than remove); two-tone headline; logo row needs real permission and links (#22) | analyzed |
| R10-incredible-home | <https://www.incredible.one/> (hero since changed) | screenshot, gallery unknown | 2026-10-30 | landing | — | — | rejected: funding pill above the headline (#24, #41), '10k+ users' avatar cluster (#12, #22), glass prompt box (#3), generic golden-hour field photo (#68), logo wall (#22), two-tone serif headline with a typo, cream ground (#5) | analyzed |
| R11-efficense-home | <https://www.efficense.com/> | screenshot, gallery unknown | 2026-10-30 | product marketing | — | — | rejected: grid-line background (#46), floating UI cards (#42), avatar stack (#12), icon orbit (#16), toggle eyebrow above the headline (#24) | analyzed |
| R12-kavana-home | unknown (screenshot only) | screenshot, gallery unknown | 2026-10-30 | landing | — | — | rejected: gradient headline (#2), neon cubes on black (#6), glow (#47), generic 3D track (#68), 'Empowering', 'cutting-edge', 'seamlessly', 'revolutionize' (#20), 'powered by' badge (#24) | analyzed |
| R13-beew-home | <https://beew.studio/> | screenshot, gallery unknown | 2026-10-30 | landing | — | — | rejected: blurred gradient form (#4, #47), tag pills above the headline (#24), client logo marquee (#22, #29); worth noting: the press card with a real team photo and a funding headline is a fair proof form (typo 'as raised') | analyzed |
| R14-portfolios-here | <https://portfolios.here/> | the directory itself | 2026-12-08 | portfolio | A curated set of personal sites to build a repertoire from: save about 10, write what repeats. Not one pattern. | #83 | not mined; do not copy a page | saved |
| R15-bentogrids | <https://bentogrids.com/> | the directory itself | 2026-12-08 | landing | A gallery of bento layouts. Use it to see unequal tiles with real content, which is candidate 17. Not one pattern. | #11, #43 | not mined; equal icon tiles in the gallery are still #43 | saved |
| R17-laws-of-ux | <https://lawsofux.com/> | principle source | 2026-12-08 | — | Choice overload and cognitive load, the named basis for #69 and #77. Not a visual pattern. | #69, #77 | not a site to restyle from | saved |
| R18-opengraph-xyz | <https://www.opengraph.xyz/> | checker | 2026-12-08 | — | A preview of the share card. Use it to check #78. Not a visual pattern. | #78 | not a site to restyle from | saved |

R1–R13 are hero sections Eduardo sent as screenshots on 2026-10-30; the images live off-repo in
`/workspace/premium-refs/<id>/`. Rejected rows keep "—" for the move and list what the page
commits. R1–R13 are not candidates yet; mining comes next. R14–R18 were logged from the
2026-12 expert-review thread. They stay `saved` until someone reads them and mines a move.
Pattern-map gaps these rows speak to are listed under "References on file" in [pattern-map.md](pattern-map.md).

### Reference template

```markdown
| R<n>-<slug> | https://… | Awwwards | YYYY-MM-DD | landing | One plain sentence naming the move. | #7, #24 | #3 kept with caveat (frosted nav dropped) | saved |
```

When the reference is mined, its pattern becomes a numbered entry under "Candidates" (entry
template below) whose **Source** line cites the reference id, e.g. `Reference R1-studio-name-work`.
If a candidate for the same move already exists, add the id to that entry's **Source** line
instead of writing a second entry.

## Vetting

Patterns move through five states. Only an eval run (see the repo's `eval/`) promotes a candidate;
taste debates do not.

1. **saved:** a source is logged in "Sources (inbox)", or a reference in the "Reference inbox"
   above, with link, date, license (sources) or gallery (references) and why it's here.
2. **analyzed:** the source has been read in full; its license and claims are checked.
3. **mined:** its patterns were extracted, checked against anti-patterns and craft, and either
   written up as candidates or listed under "Considered and rejected".
4. **candidate:** an entry exists here, paraphrased (never copied), citing the source file.
5. **vetted:** an eval run used the pattern, the output cleared `slop-lint` and visual QA, and the
   rubric did not score it as slop. Record the run in the entry.

## Entry template

```markdown
### N. Name (candidate | vetted)
- **What:** one or two sentences.
- **Use when:** surface type and dial range (e.g. persuade/showcase, M7+).
- **Build:** stack-agnostic steps with values inside craft and dials; a GSAP/CSS line if useful.
- **Guard:** performance, accessibility, `prefers-reduced-motion` behavior.
- **Slop risk:** the point where it tips into slop, with anti-pattern numbers.
- **Allowed exceptions:** none, or the exact rule it may bend and only when `DESIGN.md` logs why.
- **Source:** source name and file; vetting run if vetted.
```

## Sources (inbox)

Libraries, skills and courses that hold many patterns. Single sites go in the Reference inbox above.

### MotionSites skill (Viktor Oddy): `mined`

- Post: [x.com/viktoroddy/status/2114684257109254434](https://x.com/viktoroddy/status/2114684257109254434) (2026-10-26), with a 13 s demo video of 11 sites.
- Repo: [github.com/Motionsites-AI/claude-skill](https://github.com/Motionsites-AI/claude-skill), read at commit `faa30d5`.
- License split: the skill instructions, `references/` and `scripts/` are MIT (© 2026 MotionSites).
  The `examples/` prompts and `media/` assets are © MotionSites: usable to build sites, not to
  redistribute as a collection. This file paraphrases MIT reference material only; it copies no
  example prompt, media URL or code.
- Scale: the post says "700+ designs". The repo holds 40 example prompts, 58 technique recipes and a
  media shelf; the README calls this a free sample of a paid library (500+ prompts).
- What it teaches well: one signature per page, a precise spec before code, real media, and a
  screenshot-and-fix loop. What clashes with this skill: liquid glass, serif-italic accents, gradient
  and shimmer text, springy easing, attention loops, social-proof and stat micro-components, and
  generic AI hero footage (see [anti-pattern 68](anti-patterns.md)).
- Paths below are relative to `plugins/motionsites-web-builder/skills/motionsites-web-builder/`.

## Candidates

### 1. Ordered hero entrance (candidate)
- **What:** The hero arrives in reading order (nav, headline, sub, primary action, then anything secondary), each piece a short rise and fade, so the eye is led instead of hit all at once.
- **Use when:** Persuade or showcase heroes, M5+.
- **Build:** `opacity 0 → 1` plus `translateY` of 16px or less; 300–500ms each with an ease-out curve whose control points stay within 0–1 (e.g. `cubic-bezier(.22,1,.36,1)`); siblings 80–120ms apart; the whole sequence done by about 1.2s so the primary action is usable early. Hero media may settle from `scale(1.03)` to 1 inside the same 500ms. Wait for `document.fonts.ready` so lines don't reflow mid-entrance. GSAP: one `timeline` with `from(..., {opacity:0, y:16, stagger:.1})`.
- **Guard:** The rest state is visible: hide only via `animation-fill-mode: both` or a class added by JS, and force the final state if the animation never starts. After the entrance, clear the transform so hover transforms still work. Reduced motion: final state, no movement.
- **Slop risk:** No label above the headline in the sequence (#24). Applying the same entrance to every section turns a hero move into a page-wide tic; sections use pattern 2.
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/techniques/type-and-text-motion.md` §1–2, `references/craft.md` § Motion. Their blur-in and 0.8–1.8s durations are dropped (craft: opacity/transform only, ≤ 500ms).

### 2. Once-only in-view reveal (candidate)
- **What:** Blocks below the fold rise and fade once as they enter the viewport; a small group cascades.
- **Use when:** Sections after the hero, M4+.
- **Build:** `opacity` plus `translateY` of 16px or less, 200–300ms at M4–6 (up to 500ms for a large block at M7+), at most 3 staggered items per group. Trigger with IntersectionObserver around `threshold: .15` and a bottom `rootMargin` of about -10%; for blocks taller than several viewports use `threshold: 0`. GSAP: `ScrollTrigger.batch` with `once: true`.
- **Guard:** Hide targets only when JS has run (a class on `<html>`). Reduced motion: nothing is hidden or moved.
- **Slop risk:** Animating every paragraph, footer and list row makes reading wait on motion. Fade plus scale plus slide on the same card is too much; pick one move.
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/techniques/scroll.md` §1. Their 0.7s / 30px default is restated inside the MOTION dial.

### 3. Masked line rise (candidate)
- **What:** Display lines (or words) rise out of a clipped slot, so type looks set rather than faded in.
- **Use when:** One display statement per page, M6+. One headline treatment per page.
- **Build:** Each line in an `overflow: hidden` wrapper; the inner span goes `translateY(110%) → 0`, 400–500ms ease-out, lines 100–140ms apart. Pad the clip box slightly (with an equal negative margin) so descenders are not cut. Keep each word `nowrap`. GSAP: SplitText with line masks, `from(lines, {yPercent:110, stagger:.12})`.
- **Guard:** Without JS the heading is plain text. Give the parent the full string as `aria-label` and hide the split spans from assistive tech. Reduced motion: no rise.
- **Slop risk:** Stacking it with character cascades, scramble or a typewriter. Type must stay within the hero cap (#34) and tracking no tighter than -0.04em (#62).
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/techniques/type-and-text-motion.md` §4. Their 0.7–1.2s durations are restated to ≤ 500ms.

### 4. Scroll-paced statement reveal (candidate)
- **What:** One short statement in large type goes from a muted ink to full ink word by word as the reader scrolls through it, so reading pace and scroll pace match. Also the mechanism for marking slop words in a sample at scroll pace.
- **Use when:** One block per page, a manifesto line or a statement, never body copy. Persuade or showcase, M7+.
- **Build:** Split into inline word spans. Map the block's scroll progress (top of block at 80% of the viewport to bottom at 20%) onto each word's window around `i / N`, animating `opacity` only. The muted start state must still be readable: large text at 3:1 or more against the background. GSAP: `scrollTrigger: { start: 'top 80%', end: 'bottom 20%', scrub: true }` on a staggered opacity tween.
- **Guard:** Opacity only, so no layout shift. Reduced motion and no-JS: full ink from the start.
- **Slop risk:** More than one block per page, or using it on text people need to read in full. A start state below 3:1 fails contrast while it's on screen.
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/techniques/type-and-text-motion.md` §10. Their 15–20% start opacity is replaced by a readable muted ink.

### 5. Pinned scroll story (candidate)
- **What:** One sticky viewport carries a short sequence: real layered photography (background, subject, foreground) moves at different rates as the user scrolls a longer runway, with copy panels entering and leaving on cue.
- **Use when:** Showcase or launch pages with real layered imagery, M8+. The page's one heavy pattern.
- **Build:** A tall runway section with a `position: sticky; top: 0; height: 100vh` stage. Compute scroll progress in pixels, smooth it lightly, and write it to CSS custom properties; CSS maps those to `transform` and `opacity` only. Write the story as a table of scroll ranges before coding. GSAP: `ScrollTrigger` with `pin` and `scrub`.
- **Guard:** Never `overflow: hidden` on a sticky ancestor (use `overflow-x: clip`). Reduced motion: no smoothing, no pointer parallax; the user-driven mapping can stay, or show the end frame. Check 390px: planes must still cover.
- **Slop risk:** Movement without a story table. Using it on a persuade page whose job is a fast decision. The source's depth-of-field blur and tint filters are out (opacity/transform only), and so is any layer made of generic AI assets (#68).
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/techniques/scroll.md` §2.

### 6. Sticky stacked cards (candidate)
- **What:** 3–5 sequential items (case studies, process steps) pin one after another; each new one slides over the previous, which shrinks slightly with its top edge still showing.
- **Use when:** A real sequence of 3–5 items, showcase or persuade, M6+.
- **Build:** Each item in its own sticky slot, offset by about 28px per index; scale earlier items down by about 3% per step over section progress, `transform-origin: top center`. Radius by role (#49), one edge treatment (#48), no cards inside cards (#10).
- **Guard:** Transform only. Reduced motion: a plain stack.
- **Slop risk:** More than five items, or items that are not a sequence.
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/techniques/scroll.md` §5. Their 40–60px card radii and nested image grids are dropped.

### 7. Pointer depth on a layered hero (candidate)
- **What:** Layers of a real layered image drift by different amounts with the pointer, so a still hero gains depth. This is the page's one signature interaction.
- **Use when:** Showcase or product-object heroes with genuinely separate layers, M7+ (it is the "one signature interaction" MOTION High allows), fine pointers only.
- **Build:** Normalize the pointer to -0.5 to 0.5 and lerp it each frame; move far layers against the pointer and near layers with it, a few pixels to a couple dozen at most, vertical movement about 0.4 of horizontal. Overscan each layer so edges never show. `transform` only. GSAP: `gsap.quickTo(layer, 'x')`.
- **Guard:** Only under `(hover: hover) and (pointer: fine)` and no reduced-motion preference; touch gets the static composition. Measure an untransformed wrapper and move an inner element.
- **Slop risk:** Parallax on a flat stock photo, or on a mascot or generic 3D asset (#68).
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/techniques/depth-and-interaction.md` §3.

### 8. Fixed type over a cut (candidate)
- **What:** The footage changes (a cut, a crossfade between clips or shots) while the typography stays anchored. The type is the constant; the media is the variable.
- **Use when:** Video-led showcase heroes with real footage, M6+.
- **Build:** Turn the native `loop` off and fade the clip out just before its end and back in from the page color, so the loop reads as a cut rather than a jump; switch between clips with an `opacity` crossfade of 500ms or less, locking input for the same time and pausing the outgoing clip. Any text-tone change between bright and dark clips is a color state change of 300ms or less. The page background equals the footage's edge color.
- **Guard:** No CSS transitions on the `<video>` element itself; fade a wrapper. Pause off-screen clips. Reduced motion: poster frame, no switching. Contrast checked on the brightest frame.
- **Slop risk:** Cuts with no reason, and footage that is generic AI material (#68). The source's masked backdrop blur for text protection is out (#3).
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/techniques/video-and-media.md` §2 and §9. Their 1s crossfade and 700ms tone shift are restated within craft limits.

### 9. List-driven stage (candidate)
- **What:** An index of items next to one stage; choosing an item swaps what the stage shows (a product variant, a chapter, a model).
- **Use when:** Collections or variants of 3–6 real items, showcase or persuade, M5+.
- **Build:** The list is real buttons. Hover and focus both preview; click or Enter commits. The stage swaps with `opacity` and a small `transform`, 300ms or less, with one shared easing and a lock against overlapping swaps. Mark the active item with `aria-current` or `aria-pressed`.
- **Guard:** Keyboard reaches every item. Reduced motion: instant swap. No auto-advance.
- **Slop risk:** A sci-fi HUD costume around the list, or an auto-cycling list (#29). The source's blurred side items and multi-property 650ms carousel are dropped.
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/techniques/depth-and-interaction.md` §1 and §8.

### 10. Rolling label button (candidate)
- **What:** On hover the button label rolls up and a fresh copy rolls in from below; an arrow beside it turns to point up-right.
- **Use when:** The primary CTA and the nav CTA on studio or agency pages, M4+.
- **Build:** The label sits twice in a clipped window one line tall; hover moves the stack `translateY(-50%)` in 200–300ms ease-out, and the arrow rotates in the same time. The label names the action (#21).
- **Guard:** The duplicate label is hidden from assistive tech. Reduced motion: a color change only. Focus-visible gets the same state.
- **Slop risk:** Rolling every link on the page.
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/techniques/surfaces-and-buttons.md` §4. Their 500ms roll is restated to ≤ 300ms.

### 11. Anchored hero composition (candidate)
- **What:** Put the hero copy somewhere deliberate so the media stays clean: bottom-left editorial, split top and bottom like a magazine cover, or labels in the four corners around the image.
- **Use when:** Persuade or showcase heroes with real media, V6+.
- **Build:** Bottom-left: copy pinned to the bottom-left with a measure cap and generous bottom padding. Split: headline top-left, sub and action bottom-left, `justify-content: space-between` over the viewport minus the nav. Four corners: nav top, headline in the upper third, sub and action bottom-left, one real secondary link bottom-right. Text never sits over the subject; reposition the media (`object-position`, a slight oversize) before shrinking type. `100dvh` with a `100vh` fallback, and a short-viewport rule so the action stays above the fold.
- **Guard:** Contrast against the media; check at 1440 and 390.
- **Slop risk:** Filling the corners with unsourced stats (#26, #22), atmosphere strips (#37), local time or weather (#38), or a scroll cue (#39).
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/techniques/layout-and-ui.md` §1, `references/craft.md` § Composition.

### 12. Subject breaking the frame (candidate)
- **What:** Depth from layering: the hero image sits in an inset frame, and a real cut-out of the subject (the product, the person) overlaps the frame's edge or the headline.
- **Use when:** Product or portrait heroes with a real cut-out, V7+.
- **Build:** The frame is one layer; the cut-out is a sibling above it, anchored to the bottom (`object-fit: contain; object-position: bottom`), overlapping the frame by a set amount. Order: frame, then text, then cut-out where the overlap is wanted, with UI on top. Headline within the hero cap.
- **Guard:** The cut-out never covers words needed to read the headline. `overflow-x: clip` on the root. Decorative overlap layers are `aria-hidden`; the image itself keeps its alt text.
- **Slop risk:** The cut-out is a mascot, NFT-style character or chrome object in a void (#68). Procedural torn edges instead of a prepared cut-out (#56).
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/craft.md` § Composition ("Depth comes from layering").

### 13. Media edge equals the page (candidate)
- **What:** The page background is the color the footage or photo falls off to at its edges, so the hero needs no overlay, has no seam and never flashes.
- **Use when:** Any hero with full-bleed media.
- **Build:** The first CSS rule sets the background on `html, body`. Protect text with the lightest tool that works, in this order: footage with a calm empty zone, a soft text shadow, a late multi-stop fade at the bottom edge only. Fade media in once it has loaded.
- **Guard:** Contrast on the busiest frame of a loop (check the start, middle and end).
- **Slop risk:** A near-opaque scrim that buries the image (#57).
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/craft.md` § Colour and § Text over media, `references/techniques/video-and-media.md` §4.

### 14. Metadata label system (candidate)
- **What:** One quiet label style for real metadata (dates, locations of real work, file sizes, credits) that sets off a single large display moment.
- **Use when:** Editorial, showcase or technical pages with real metadata.
- **Build:** 11–13px, short, uppercase or small caps with wide tracking (labels are where wide tracking belongs, #63), in mono or the text face, at a contrast of 4.5:1 or more. Never above a heading.
- **Guard:** Contrast checked; labels are text, not images. At most one label style on a page, used sparingly. It never carries the primary colour (#24).
- **Slop risk:** Labels above headings (#24), the same uppercase label repeated until it is the page's accent (#24), decorative numbering (#25), atmosphere strips (#37), all-caps body copy (#55).
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/craft.md` § Typography (mono or micro-label archetype). Their 40–60% opacity is dropped for contrast.

### 15. Grain over real footage (candidate)
- **What:** A static, barely visible noise layer over video or photography that removes compression banding.
- **Use when:** Only over real video or large photographic fields that show banding.
- **Build:** A small SVG fractal-noise tile, fixed, `pointer-events: none`, a few percent effective opacity, blended `overlay` over the media. Static, not animated.
- **Guard:** Cheap as a static tile. No SVG filters inside type.
- **Slop risk:** Grain as a "vibe" on flat UI, or combined with dot grids or halftone (#60, #46).
- **Allowed exceptions:** none.
- **Source:** MotionSites `references/techniques/surfaces-and-buttons.md` §8.

### 16. Audience-mode switch (candidate)
- **What:** Two real versions of the same showcase: one for a recruiter (the proof up front, shorter) and one that meets an accessibility pass. They share tokens, type, and colour.
- **Use when:** Showcase, when both versions are actually built. A portfolio that only restyles the CV PDF does not need a second skin. It needs a reason to be a site.
- **Build:** One control that changes content, not identity. Same display face, same accent, same grid.
- **Guard:** The accessible version is not the worse page. Keyboard reaches the switch. Reduced motion shows the chosen version with no transition.
- **Slop risk:** A second identity on the second view (#83). Decorative numbering of the modes (#25).
- **Allowed exceptions:** none.
- **Source:** Expert-review thread, 2026-12. Not mined from a URL.

### 17. Worked bento (candidate)
- **What:** A feature area whose tiles are real and unequal: a screenshot, a short fact, a diagram. Not six equal cards with an icon tile.
- **Use when:** Persuade or showcase features, and only when the content actually differs in kind and size.
- **Build:** Different column spans. Real content in each tile. No tinted icon tile (#43). Not the default equal mosaic (#7, #11).
- **Guard:** Still readable at 390px, where the bento becomes a stack. One subject per tile.
- **Slop risk:** Equal tiles of icon + title + blurb. Empty tiles. A bento used because it is fashionable.
- **Allowed exceptions:** none.
- **Source:** Expert-review thread, 2026-12. R15-bentogrids is a place to look, not a page to copy.

### 18. Product UI in perspective (candidate)
- **What:** The product shown as one cropped image, set in a slight perspective, with a title and a short line. No HTML chrome, no decorative numerators.
- **Use when:** The real UI is too dense or too unfinished to rebuild in the page.
- **Build:** One image. A small rotation or a perspective tilt, not a pile of floating cards. No pure-black shadow (#72). Alt text that says what the screen shows.
- **Guard:** The image is a real screen or an obvious sketch. It does not cover the headline (#57, #42).
- **Slop risk:** Rebuilding the interface in `div`s, or a generated screenshot that could be any product (#68).
- **Allowed exceptions:** none.
- **Source:** Expert-review thread, 2026-12.

### 19. Grouped nav with filters (candidate)
- **What:** Sibling destinations (every type, every category) become one page with filters, so the nav stays at about 7 items or fewer.
- **Use when:** A catalog that grew a link per type: work, music, docs, a large product map.
- **Build:** One nav destination. Filters are real controls. The current filter is visible. A large catalog can use a tree in a sidebar instead.
- **Guard:** Each filter has a name. Keyboard reaches it. The menu control still looks like a menu (#69).
- **Slop risk:** Filters that are the same decorative tag on every card (#76). A tree used as decoration on a five-link site.
- **Allowed exceptions:** none.
- **Source:** Expert-review thread, 2026-12. Choice overload: [Laws of UX](https://lawsofux.com/choice-overload/) (R17).

### 20. Brand-derived hover (candidate)
- **What:** The hover state echoes a form the brand already has (a tilt, a crop, a colour in the logo), instead of a generic lift or a glow.
- **Use when:** Persuade or showcase, as the page's one signature hover. Not on every card.
- **Build:** `transform` or colour, 150–300ms, ease-out, from the brand object. Reduced motion: a colour change, or nothing.
- **Guard:** The resting state is already understandable (#74). Body links keep their non-colour cue. Do not invent a motion and call it the brand.
- **Slop risk:** A gimmick with no brand source. Hover on static cards. A translucent fill as the hover "style" (#73).
- **Allowed exceptions:** none.
- **Source:** Expert-review thread, 2026-12.

## Considered and rejected

From MotionSites; each hits a rule as written, so no restated version survives.

- Blur-in headlines and blur-rise entrances (`filter: blur`): craft § Motion (opacity/transform only). The rise survives as pattern 1.
- Serif-italic accent words: #59, #44.
- Liquid-glass and frosted surfaces, progressive backdrop blur: #3.
- Gradient-clipped metallic text and the shine sweep on a word: #2; the endless sweep also #29.
- Sweep-shine, halo-glow and jewel-gradient buttons: #1 (glow halos, violet stops).
- Animated conic gradient border ring: #1, #29.
- Sliding-fill buttons with a hard offset shadow: #30.
- Spring and overshoot easing (capsule menu, chip check): #28.
- Typewriter with a blinking caret: #45.
- Scramble or decode text: craft § Motion (motion explains change; text substitution is not opacity/transform).
- Rotating word slot: #29.
- Infinite and scroll-linked marquees: #29.
- Count-up stat rows and corner stat grids: #26.
- Avatar trust cluster above the headline: #12, #22.
- Announcement badge and eyebrow chip: #24, #12.
- In-page product UI mockup: #42.
- Dot grid and halftone backgrounds: #60, #46.
- Ambient radial light and cursor spotlight reveal: #47; the mask animation also breaks craft § Motion.
- Ghost word or viewport-wide wordmark (14–28vw, -0.07em): #34, #62.
- Magnetic hover: craft § Motion (decoration, not a state change).
- Light sweep on a CTA: #1 with a decorative glow; craft § Motion.
- Scroll-scrubbed and cursor-scrubbed video, boomerang loops: craft § Motion (frame seeking and canvas drawing, not opacity/transform); the source's stated use is abstract transformation footage (#68).
- Orbit rings with glowing avatars: #29, #1.
- Sand-dissolve SVG transition, cursor image trail, 3D tilted text crawl, shader backdrop: craft § Motion; the shader backdrop also #4.
- Live local time and the pulsing "available" dot: #38, #29.
- Generic AI hero footage and cut-outs from the media shelf: #68.
