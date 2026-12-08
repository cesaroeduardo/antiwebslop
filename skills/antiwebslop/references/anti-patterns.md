# Anti-pattern catalog

Each entry: **Detect** (how to spot it in code or a screenshot), **Do instead**.
`lint:` gives the matching `slop-lint` rule id, if one exists. `error` = ship-blocker,
`warn` = fix or justify in one line, `info` = look at it.

When you tell the user about a hit, do not recite the catalog title. Say what’s wrong on
*their* page in plain language — same blunt register as the skill (“Stop shipping the page
everyone has already seen”). The rows below are evidence, not a script.

Visual catalog matches require the contextual evidence and scope check in
[SKILL.md](../SKILL.md#source-of-truth-read-in-this-order-earlier-wins-on-conflict) before changing inherited tokens or shared patterns.
Confirm intentional exceptions from brand assets, documented decisions, component usage, or user direction,
and record the source and reason. Missing documentation is uncertainty, not proof of slop.
Accessibility and content-honesty failures still require a fix; brand intent does not excuse them.

## Color and surface

### 1. Purple/indigo/violet gradient and "AI glow" (`lint: purple-gradient`, error)
- **Detect:** `from-purple-*`, `via-violet-*`, `to-indigo-*`, `linear-gradient(...)` with #6366f1 / #8b5cf6 / #7c3aed / #a855f7, colored `box-shadow` halos around buttons or cards. In review, also a gradient on the cover or hero whose stops are not this brand's colours (the lint only catches the purple set).
- **Do instead:** Start from the brand's own color. Use flat fills. A gradient is earned only when both stops come from the brand and it is used once. Otherwise a flat brand surface, a photo, or type.

### 2. Gradient-text headlines (`lint: gradient-text`, error)
- **Detect:** `bg-clip-text text-transparent`, `-webkit-background-clip: text`.
- **Do instead:** Solid ink color. Get emphasis from weight, size, or one highlighted word in the accent.

### 3. Glassmorphism as decoration (`lint: glassmorphism`, warn)
- **Detect:** `backdrop-blur*`, `backdrop-filter: blur()` on cards, navbars, and badges all at once; translucent white borders everywhere.
- **Do instead:** Opaque surfaces separated by value (lighter or darker step) or a 1px hairline. Use blur only where content really scrolls under something (a sticky nav over imagery).

### 4. Decorative blur blobs and orbs (`lint: blur-blob`, warn)
- **Detect:** absolutely positioned `rounded-full blur-3xl` divs, `filter: blur(80px)` circles behind the hero.
- **Do instead:** Real imagery, product UI, a typographic composition, or plain space.

### 5. Cream + terracotta "AI editorial" (`lint: cream-terracotta`, error)
- **Detect:** background #F4F1EA / #F5F0E8 / #FAF7F2 with #C2410C / #D97757 / #CC785C accents and a generic serif display face.
- **Do instead:** Derive warmth from the brand if it has any. If you want an editorial feel, commit to a specific typeface and grid, not the stock palette.

### 6. Neon-on-black dark mode
- **Detect:** #000 canvas with saturated cyan/magenta/lime glows and glowing borders, used as a default dark theme.
- **Do instead:** An off-black canvas (#0E0F11 to #16171A), 2–3 surface steps, one accent at reduced chroma, `color-scheme: dark`. A saturated neon-on-black system is a legitimate choice when it is the documented identity (a mascot, one palette used consistently), not a glow dropped on a generic page. Same test as every other catalog hit.

## Layout and composition

### 7. Centered hero + three equal feature cards (`lint: three-col-grid`, info)
- **Detect:** centered H1/sub/two buttons, then `grid-cols-3` of icon + title + two lines, repeated down the page.
- **Do instead:** Pick a composition from the content: left-aligned headline with product visual, split layout, a single strong statement with proof underneath, a feature list with unequal emphasis (one lead feature, smaller secondary ones).

### 8. Centered everything (`lint: centered-everything`, info)
- **Detect:** `text-center` (or equivalent) applied as a default across most sections, especially long body paragraphs, with no Design Read or dial reason — the lazy “everything centered” template.
- **Do instead:** Treat alignment as a composition choice, not a habit. Left-align body copy when the page is reading-heavy or VARIANCE is mid/high. **Centered layouts are fine** when they are intentional: low VARIANCE (V1–3: symmetric / single column — see [dials](dials.md)), short statements and CTAs, quotes, splash / invite / manifesto pages, or when `DESIGN.md` / the Design Read calls for a centered composition. Flag the default, not every centered page.

### 9. Same rhythm for every section
- **Detect:** every section = small label + H2 + gray subtitle + grid. Same padding, same width.
- **Do instead:** Vary density and width by section job (proof = dense, story = narrow and airy, pricing = tabular). See [craft § rhythm](craft.md#spacing-and-rhythm).

### 10. Cards inside cards; card stacks for everything
- **Detect:** bordered/shadowed containers nested 2+ deep; every piece of content boxed.
- **Do instead:** Group with space and alignment first, then a divider, then a card only if the thing is a separate, clickable object.

### 11. Default bento grid
- **Detect:** a 2×3 or 3×3 mosaic of rounded tiles with icons and one-line claims, used because it is fashionable.
- **Do instead:** Use a bento only when the tiles show real, different content (screenshots, data, quotes) of meaningfully different sizes.

### 12. Hero overlays and stickers
- **Detect:** floating badges ("✨ New", "🚀 v2.0"), detached labels, rotated stickers, avatars stacked with "Join 10k+".
- **Do instead:** Put announcements in the nav or under the primary action as a plain text link. Nothing sits above the headline (see 24).

## Typography

### 13. Inter/Roboto/Arial as the only display face (`lint: default-font`, info)
- **Detect:** one family for everything, all headings `font-bold` at roughly the same sizes.
- **Do instead:** Choose a display face with character that fits the Design Read and pair it with a readable text face (see [craft § typography](craft.md#typography)). Inter is fine for body and UI text.

### 14. No type scale
- **Detect:** arbitrary sizes (`text-[37px]`, 15 different sizes), headings that barely differ from body in size or optical weight (same weight, near-same size).
- **Do instead:** A ratio-based scale with 6–8 steps; headline at least 2.5× body on desktop.

### 62. Crushed display tracking (`lint: crushed-tracking`, warn)
- **Detect:** `tracking-tighter`, `tracking-[-0.05em]` (or tighter), or `letter-spacing` ≤ −0.05em on display type — glyphs colliding because “modern” means crushed.
- **Do instead:** Slight negative tracking on large sizes only (−0.01 to −0.03em); never tighter than −0.04em (see [craft § typography](craft.md#typography)).

### 63. Wide tracking on body (`lint: wide-body-tracking`, warn)
- **Detect:** `tracking-wide` / `wider` / `widest` or `letter-spacing` ≥ ~0.05em on body-sized paragraphs.
- **Do instead:** Default tracking for body. Reserve wide tracking for short labels and eyebrows.

### 64. Weightless display headline (`lint: weightless-display`, warn)
- **Detect:** `font-thin` / `extralight` / `light` or `font-weight: 100–300` at display size (`text-4xl` and up).
- **Do instead:** Medium or semibold for display. A real light cut is fine when the brand loads that face on purpose — not as the default “airy” hero.

### 65. Mono as body copy (`lint: mono-body`, warn)
- **Detect:** `font-mono` / `font-family: …monospace` on paragraphs or body-sized prose (not `code` / `pre` / tiny labels).
- **Do instead:** Mono for data, labels, and code. Body copy stays in the text face (see [craft § typography](craft.md#typography)).

### 66. Body measure too wide (design review)
- **Detect:** continuous body copy past ~75 characters per line with no `max-w-prose` / `max-width: …ch`.
- **Do instead:** Cap measure at 60–75 characters (`max-width: 65ch`).

### 67. Widow lines (`lint: missing-wrap`, warn)
- **Detect:** a multi-line title, description, tag, caption, footnote, or hint under a button group with a single word alone on the last line; or a display `h1`–`h3`, lead paragraph, caption, or footnote without wrap utilities when the file has no global `text-wrap` rule.
- **Do instead:** Titles: `text-balance` / `text-wrap: balance`. Descriptions, captions, footnotes, and short hints: `text-pretty` / `text-wrap: pretty`. Confirm at 1920, 1440, and 390 in visual QA. A tag that breaks onto two lines is the same failure.

## Components and decoration

### 15. Uniform radius + shadow on everything (`lint: uniform-radius-shadow`, warn)
- **Detect:** the same `rounded-2xl shadow-lg` (or `rounded-xl shadow-md`) on cards, buttons, inputs, images.
- **Do instead:** A radius scale by role (controls small, containers medium, media square or large) and elevation only for things that float (menus, dialogs).

### 16. Icon soup (`lint: icon-soup`, warn)
- **Detect:** a lucide/heroicons icon in every card, bullet, button, and heading; many icons imported in one file.
- **Do instead:** Icons only where they speed up recognition (nav, controls, status). Feature lists can use numbers, typography, or real screenshots.

### 17. Emoji as bullets, icons, or badges (`lint: emoji-decoration`, error)
- **Detect:** emoji at the start of list items, headings, buttons, or badges (🚀 ✨ ⚡ 🔥 ✅).
- **Do instead:** Real list markers, an icon from the project set, or nothing.

### 18. `transition: all` and unguarded motion (`lint: transition-all`, error; `lint: motion-no-reduce`, warn)
- **Detect:** `transition-all`, `transition: all`; keyframes or `animate-*` with no `prefers-reduced-motion` / `motion-safe:` / `motion-reduce:`.
- **Do instead:** Transition named properties (`opacity, transform`), 150–300ms, and guard non-essential motion.

### 19. Removed focus outline (`lint: outline-none`, warn)
- **Detect:** `outline-none` / `outline: none` without a `focus-visible` replacement.
- **Do instead:** `focus-visible:` ring in the accent color, offset 2px.

## Copy and content

### 20. Generic hero and marketing copy (`lint: slop-copy`, error)
- **Detect:** "Unlock the power of", "Supercharge", "Seamless", "Elevate your", "Revolutionize", "Next-level", "Cutting-edge", "Harness", "Empower", "Effortless", "In today's fast-paced world", "Built for the future", "lorem ipsum".
- **Do instead:** Say what the product does, for whom, with a concrete noun and number: *"Track every Pokémon Unite match you play, with per-hero win rates."*

### 21. Generic CTAs (`lint: generic-cta`, warn)
- **Detect:** "Get Started", "Learn More", "View more", "Sign Up Now", "Try it free" as the only CTA text; the same link or button label under every card in a grid (six "View more" links weigh the whole block).
- **Do instead:** Name the action and object: "Open the build wheel", "Import my matches". In lists, use one section-level action, an icon-only control with a tooltip, or reveal the control on row hover — do not repeat the same CTA label on every card.

### 22. Fake social proof and metrics (`lint: fake-proof`, warn; `lint: placeholder-name`, warn)
- **Detect:** "Trusted by 10,000+ teams", "10x faster", "99.9% uptime", testimonials from "Jane Doe, CEO at Acme", logo walls of companies that are not customers.
- **Do instead:** Use only real, sourced proof. If none exists, leave the section out, or mark it `TODO(content): real testimonial` so it cannot ship by accident.

### 23. Stock filler content
- **Detect:** placeholder paragraphs that could describe any product; stock photos of people pointing at laptops; three-word feature titles ("Fast. Secure. Reliable.").
- **Do instead:** Use the project's real content: actual screenshots, data, names, prices, changelog items. Ask for content when it is missing rather than inventing it.

## Newer tells

### 24. Eyebrow / kicker above a heading (`lint: eyebrow-kicker`, warn)
- **Detect:** a tiny uppercase, letter-spaced or pill-shaped label ("INTRODUCING", "Features", "New") on the line right before an H1–H3. The same label style repeated across the page, especially when the primary colour is spent on those labels instead of the action.
- **Do instead:** Delete it, or put its useful words into the heading. At most one label style, used sparingly, and never as the colour carrier of the primary (see #63 and premium pattern 14). Wayfinding belongs in breadcrumbs or the nav. One eyebrow is not the tell. A page of them is.

### 25. Decorative section numbers (`lint: section-number`, warn)
- **Detect:** "01 — Discover", "02 / 05", a nav index, or a step number where the count and the order do not matter. A counter stacked on a numbered step counts twice.
- **Do instead:** Number a step only when the reader must take it in that order and the count means something (step 3 of 5). Otherwise the heading is enough. Do not add a counter beside a number that already has a job.

### 26. Hero-metric row (`lint: hero-metric`, warn)
- **Detect:** three or more huge numbers with tiny captions ("99%", "2.4M", "150+"), usually right under the hero.
- **Do instead:** Use a number only when it is real, sourced, and explains the product; give it a sentence of context. One meaningful number beats a row of vague ones.

### 27. Colored side-tab borders (`lint: side-tab-border`, warn)
- **Detect:** `border-left: 4px solid <color>` or `border-l-4 border-<color>` on ordinary cards, list items, or quotes.
- **Do instead:** Keep side stripes for real status (an error or warning callout). Elsewhere separate with space or a full 1px hairline.

### 28. Bounce, elastic, or overshoot easing (`lint: bounce-easing`, warn)
- **Detect:** `animate-bounce`, `easeOutBack`/`elastic`, `cubic-bezier()` with a y value below 0 or above 1.
- **Do instead:** A short ease-out that settles once. Playful springs only where the brand is explicitly playful, and never on routine UI like dialogs.

### 29. Endless attention loops (`lint: attention-loop`, warn)
- **Detect:** a small `rounded-full` dot with `animate-ping`/`animate-pulse`, `<marquee>`, logo tickers that scroll forever.
- **Do instead:** Static status stays static; animate only a real change. Logo rows sit still and can be scanned at the reader's pace.

### 30. Hard offset shadows (`lint: hard-offset-shadow`, warn)
- **Detect:** `box-shadow: 6px 6px 0 #000`, `shadow-[4px_4px_0_...]` on a site that is not neobrutalist anywhere else.
- **Do instead:** Elevation from soft, offset shadows on floating UI only, or no shadow at all. Use the hard block shadow only if the whole visual language is built on it.

### 31. Gray text on colored surfaces (`lint: gray-on-color`, warn)
- **Detect:** `bg-indigo-600 text-gray-400`, or neutral gray copy on any saturated panel.
- **Do instead:** Use a light ink, or a tint of the surface's own hue for secondary text, and check contrast against the real background.

### 32. Em-dash overuse (`lint: em-dash-overuse`, warn)
- **Detect:** em dashes on four or more lines of one file's visible copy ("Fast — reliable — secure"). The lint stays at that count. In review, also rewrite a dash in a headline or a microcopy label even under the count: it reads as generated copy, including in languages that use the dash.
- **Do instead:** A period, a comma, or a colon. Keep a dash only where an aside really interrupts the sentence. A decorative dash with no job goes too.

### 33. "Not X. A Y." slogan contrast (`lint: not-x-a-y`, warn)
- **Detect:** "Not just another dashboard. A command center.", "It's not a tool. It's a platform."
- **Do instead:** Say what it does in one plain sentence. If the difference from alternatives matters, name the alternative and the concrete difference.

### 34. Oversized hero headline (design review)
- **Detect:** the headline alone fills the first viewport; more than 3 lines at 1440px or more than 5 at 390px; the CTA falls below the fold.
- **Do instead:** Shorten the headline first, then cap the size (see [craft § typography](craft.md#typography)).

### 35. Off-system values (`lint: token-font`, `token-color`, `token-radius`, warn)
- **Detect:** fonts, hex colors, or radii in code that are not in the project's DESIGN.md `design-tokens` block.
- **Do instead:** Use a documented token. If the new value is intentional, add it to DESIGN.md first (and log why), then use it.

### 36. Trailing-period wordmark (`lint: period-logo`, warn)
- **Detect:** a brand or logo lockup that ends with a decorative period ("Acme.", "Linear.", "`<CYBER./>`"). Common in Claude/ChatGPT-invented marks.
- **Do instead:** Drop the trailing dot. Periods belong in sentences, not in the name of the product.

### 37. Hero decoration text strips (`lint: hero-text-strip`, warn)
- **Detect:** mono or all-caps strips along the hero edge naming abstract nouns joined by dots or slashes ("BRAND. MOTION. SPATIAL.", "TYPE / FORM / MOTION").
- **Do instead:** Leave the hero edge empty, or put one concrete product fact there. Atmosphere words are not a composition.

### 38. Locale / time / weather strips (`lint: locale-weather`, warn)
- **Detect:** atmospheric chips like "Lisbon 14:23 · 18°C", "NYC · Clear · 72°F", or a live clock + city that is not the product.
- **Do instead:** Drop it. Local time and weather belong only when the product is about place, travel, or weather.

### 39. Scroll cues (`lint: scroll-cue`, warn)
- **Detect:** "Scroll", "Scroll to explore", "Scroll down", bouncing chevrons or mouse icons that tell the visitor to scroll.
- **Do instead:** Delete them. The page already scrolls; the next section should make that obvious by content, not by a prompt.

### 40. Marketing version footers (`lint: version-footer`, warn)
- **Detect:** `v1.4.2`, `Build 0048`, `last sync 4s ago`, or similar build/devtool fixtures on a landing or portfolio page.
- **Do instead:** Keep version strings in changelogs, docs, or the product UI. Marketing pages do not need a build stamp.

### 41. Hero version labels (`lint: hero-version`, warn)
- **Detect:** `BETA`, `V0.6`, `INVITE-ONLY`, `EARLY ACCESS` pills in the hero when the brief is not a launch announcement.
- **Do instead:** Put release status in the nav or a changelog link. The hero sells the product, not the build channel.

### 42. Fake product UI mockups (design review)
- **Detect:** terminals, task lists, dashboards, or chat panes built from styled `div`s that do not show the real product. Text-heavy fake chrome, decorative numerators, and a shadow under the drawing are the loud version.
- **Do instead:** A real screenshot, or the product as a cropped image in perspective, with a title and a short description and no decorative numerators. A sketch is fine when it is clearly a drawing. If you have no shot yet, leave `TODO(content): product screenshot`. Invented chrome reads as placeholder.

### 43. Icon tile above a heading (`lint: icon-tile`, warn)
- **Detect:** an icon in a rounded, tinted, or opaque square (any size) on a feature, or the stock set (bolt, rocket, sparkle) as the feature language. Cards in a row that each open with that tile are the usual shape.
- **Do instead:** A worked bento of real content, or one tailored icon family with no filled tile. A small icon beside the title is fine only when it is that family and it does not outrank the words. Do not swap the tile for a smaller tinted square and call it fixed.

### 44. Italic serif display headline (`lint: italic-serif-display`, warn)
- **Detect:** an oversized italic serif (or `font-serif italic` at display size) used as the default "editorial" hero look.
- **Do instead:** Pick a display face that fits this product. Italics for emphasis inside a sentence, not as the whole brand voice by default.

### 45. Decorative blinking cursor (`lint: blink-cursor`, warn)
- **Detect:** a blinking caret or block cursor on static copy, fake terminals, or headlines that are not editable.
- **Do instead:** Keep a caret only where the user can type. Static text does not need to look like a prompt.

### 46. Decorative grid-line background (`lint: grid-bg`, warn)
- **Detect:** a full-bleed line grid or graph paper behind a marketing section that is not a canvas, map, or editor.
- **Do instead:** Plain surface, real imagery, or space. Grids belong to tools that measure or align.

### 47. Soft spotlight behind content (`lint: soft-spotlight`, warn)
- **Detect:** a faint radial glow or soft spotlight behind a card or section used only to "add depth".
- **Do instead:** Hierarchy from size, weight, and spacing. Glow when light is part of the brand language, not as default emphasis.

### 48. Hairline border with wide shadow (`lint: hairline-wide-shadow`, warn)
- **Detect:** a 1px border and a large soft shadow defining the same card at once.
- **Do instead:** Pick one edge treatment: a hairline *or* elevation. Two outlines make the surface muddy.

### 49. Extreme border-radius on cards (`lint: extreme-radius`, warn)
- **Detect:** small cards with huge radii (`rounded-3xl`, `rounded-[2rem+]`) that squeeze the content into a soft blob.
- **Do instead:** Match radius to size: controls small, cards medium. Large radii are for pills and media, not every tile.

### 50. Redundant copy in one container (design review)
- **Detect:** the same idea repeated as label, placeholder, helper, and button text inside one field or card.
- **Do instead:** Say it once, in the strongest slot. Extra lines that restate the same thing slow reading without helping.

### 51. Double borders on every list row (`lint: row-double-border`, warn)
- **Detect:** `border-t` plus `border-b` (or top and bottom hairlines) on every row of a long list or spec table.
- **Do instead:** One divider between rows, or a different component (cards, tabs, a compact table). Stacked double rules add noise.

### 52. Photo-credit captions as decoration
- **Detect:** invented studio captions under stock images ("Field study no. 12 · Ines Caetano") used as atmosphere.
- **Do instead:** Credit only real photographers and real shoots. If there is no credit, leave the caption out.

### 53. Mid-page theme flip (design review)
- **Detect:** a light page that drops into a full dark band (or the reverse) mid-scroll with no brand reason.
- **Do instead:** Pick light, dark, or system once for the page. A single contrasting band is fine for a real CTA or media break, not as a default section skin.

### 54. Repeating-gradient stripes (`lint: stripe-fill`, warn)
- **Detect:** `repeating-linear-gradient` stripes filling empty space as decoration.
- **Do instead:** A plain fill, or a texture that belongs to the brand. Stripes as wallpaper are visual noise.

### 55. All-caps body text (`lint: all-caps-body`, warn)
- **Detect:** paragraphs or long blocks set in `uppercase` / `text-transform: uppercase`.
- **Do instead:** Sentence case for body copy. Reserve all-caps for short labels and headings.

### 56. Jagged image masks (`lint: jagged-mask`, warn)
- **Detect:** CSS `clip-path` polygons that fake a torn or organic photo edge.
- **Do instead:** A clean crop, or a prepared cut-out asset. Procedural jagged masks look unfinished.

### 57. Images buried under overlays (design review)
- **Detect:** a near-opaque gradient or scrim that hides the image underneath until it might as well be a flat color.
- **Do instead:** Lighten or remove the overlay until the image contributes, or drop the image and use a solid surface.

### 58. Justified body text (`lint: justified-body`, warn)
- **Detect:** `text-align: justify` / `text-justify` on body paragraphs.
- **Do instead:** Start-aligned text. Justification on the web leaves uneven word gaps, especially on narrow screens.

### 59. One-word italic serif (`lint: italic-serif-word`, warn)
- **Detect:** one word (or a short phrase) inside a sans-serif headline set in italic serif — e.g. `Build <span class="font-serif italic">better</span> products` — as a stock “editorial accent”.
- **Do instead:** Keep the headline in one family. Emphasize with weight, color, or size. A mixed serif accent is earned only when the brand already pairs those faces on purpose.

### 60. Decorative dotted or faded grid (`lint: faded-dot-grid`, warn)
- **Detect:** a dotted or checkered background (often `radial-gradient` dots or a fine square grid) that fades out at the edges via `mask-image` / a soft radial wash — atmosphere behind a hero or section that is not a real canvas.
- **Do instead:** Plain surface, real imagery, or space. If a grid is needed for a tool UI, keep it sharp and full-bleed in the workspace, without a vignette fade.

### 61. Component-library monoculture (`lint: kit-monoculture`, warn)
- **Detect:** the same kit combo stamped everywhere — `Card` + `Badge` + `Button` + `Separator` + `Dialog` (or their shadcn/Radix cousins) — even when plain text, a list, or a single action would do.
- **Do instead:** Reach for the lightest structure that fits the job. Cards and dialogs earn their keep when the content is a separate, interactive object; otherwise use spacing, typography, and a link.

### 68. Generic AI hero assets (design review)
- **Detect:** the hero's footage, render or cut-out is stock generative material that could front any brand: neon rings around classical statues, chrome surrealism, NFT-style or mascot characters, rotating mandalas, vaporwave AI landscapes, glowing translucent flowers, an isolated object floating in a glass or chrome void, a silhouette walking toward a glowing portal. The same tell on a portrait: plastic skin, dead lighting, a face that could belong to anyone. Flat SVG illustrations and motion that "smell" generated count when they are not carrying a real identity. The technique around a shot (video hero, parallax, cut-out, crossfade) can be fine; the footage is the tell. Lint can't tell this from real footage, so check the rendered hero.
- **Do instead:** Show the real thing: the product, the people who make or use it, the place it happens. A person gets a real photo of that person, or no photo. An illustration is fine when it is this brand's, and a phone or board mockup should look like the object (real device, avatars that are not copies of each other). With none of that to hand, ship a type-only hero and ask for real media. Don't fill the slot with atmosphere.

## Chrome, density, and shipping

From a public design-review thread (December 2026). Each one still needs the shared test: a documented identity can keep the move. Do not delete a disclaimer that marks fictional data. The thread's strike through one of those lines was not clear enough to become a rule.

### 69. Nav overload or a menu you cannot find (design review)
- **Detect:** More than about 7 top-level destinations with no grouping, or a menu control with no hamburger, label, or other affordance a reader finds at a glance. Past ~7 options people stall (choice overload).
- **Do instead:** Group into 7 or fewer. Merge siblings into one filterable page. Use a tree or sidebar for a large catalog. The control should look like a menu. A count of links is not linted: footers and docs false-positive.

### 70. Mixed icon styles and glyph arrows (`lint: icon-style-mix`, info)
- **Detect:** Two stroke or fill styles on one view, typed `→` `←` `↓` mixed with SVG icons, or a native arrow character used as back or next.
- **Do instead:** One family, one stroke, one size grid. If the identity is ASCII, use ASCII everywhere, including the arrow (`<--`), and keep it off charts and data.

### 71. Border and divider overuse (`lint: border-overuse`, warn)
- **Detect:** A border on most surfaces, a divider between every section or row, or a border colour that shouts. Hairline token borders are not this.
- **Do instead:** Separate with space and surface steps. Keep a divider where it groups data. Soften a kept border toward the surface (about 1.3:1). Run a divider the full width, or not at all.

### 72. Pure black or heavy shadows (`lint: black-shadow`, warn)
- **Detect:** `box-shadow` with `#000` or `rgba(0,0,0,…)` above about 0.25 opacity, or a large black blur under cards and images.
- **Do instead:** No shadow, or a low-opacity shadow tinted from the surface. Depth comes from surface steps. A hard offset shadow only if the whole language is neobrutalist (#30).

### 73. Translucent buttons as the main style (`lint: opacity-button`, info)
- **Detect:** A translucent fill (`bg-white/10`, `bg-black/20`, `rgba` background) as the button's resting style, or a ghost-tint button competing with a solid one.
- **Do instead:** One button language. Primary is a solid brand fill. Secondary is an outline or a text link with a real hover, not a see-through fill. `hover:opacity` on a solid button is not this.

### 74. Inconsistent click affordance (`lint: hover-non-clickable`, info)
- **Detect:** Links and buttons styled differently in different blocks, or a hover (lift, glow, colour) on something with no `href`, button, or handler.
- **Do instead:** One rule for the site. On nav, cards, and other UI controls, weight can mean clickable and the underline appears on hover. Inline links in body text keep a non-colour cue at rest (underline or equivalent): colour alone must not identify a link (WCAG 1.4.1). Hover never lands on static text.

### 75. Native media controls on an identity-rich page (`lint: native-controls`, warn)
- **Detect:** `<video controls>` or `<audio controls>` wearing the browser skin on a page that otherwise has an identity.
- **Do instead:** A custom control in the site's tokens (play, scrub, mute, fullscreen, captions), keyboard operable, with the nested-radius rule (#81). Unstyled `<select>` and range inputs are not linted: restyle them on a designed marketing or showcase surface, and keep the product kit's native controls on operate UI.

### 76. The same tag on every card (`lint: repeated-tag`, warn)
- **Detect:** One label repeated on every card in a group. A tag longer than about three words, or a tag that wraps to two lines, is the same family of failure (#67).
- **Do instead:** A tag that differs and carries information, or no tag. Keep the text short enough for one line.

### 77. Text budget blown (`lint: hero-word-budget`, info)
- **Detect:** A hero with roughly 25 or more words on screen, two or more text-only sections in a row, or a block so full that nothing is left to look at. The lint only counts words in an `h1`. The rest is review. Cognitive load: the eye gets tired.
- **Do instead:** One claim in the hero. Break a text run with a real image or illustration. Give each section one subject. A section that is empty next to the others at 1920px is the other failure: fill it or cut it.

### 78. Missing share image (`lint: missing-og`, error)
- **Detect:** A page-level HTML document (`<!doctype html>` plus `<head>`) with no `og:image` and no framework `openGraph` image.
- **Do instead:** A 1200×630 image in the site's real display face, on-brand. Check the preview before shipping. The share card does not get a friendlier font than the site.

### 79. Colour or type that is not the brand (design review)
- **Detect:** A primary or accent that is not in the logo or brand assets, one word in a colour nothing else uses, or a share image set in a different face from the site. Off-token hex is already #35.
- **Do instead:** Derive tokens from the logo and the brand assets. Let the brand's shapes lead (a hover that echoes a brand object). Write the reason in DESIGN.md when a colour is new.

### 80. Unnatural action labels (design review)
- **Detect:** An action label in the infinitive, or another mood that does not match how that language addresses a user ("Ligar o som" where the imperative is the natural label). A hero line whose verb does not read naturally is the same check.
- **Do instead:** Imperative, one verb, the same pattern on every control. Read the label out loud.

### 81. Nested radius that ignores the padding (`lint: nested-radius`, info)
- **Detect:** An inner corner whose radius is greater than or equal to its parent's while the parent is padded, so the inner corner collides with the outer one.
- **Do instead:** Inner radius = outer radius − padding. The same radius only when the inner edge sits flush.

### 82. Borrowed cursor effects (design review)
- **Detect:** A trailing cursor, cursor label, or follower copied from a common demo (the Figma-style cursor in particular) because it is fashionable. It tires, and a lot of people already use it.
- **Do instead:** Change it until it belongs to this brand, or leave the system cursor alone. A skip control does not make a saturated effect original (#29).

### 83. A section in a different identity (design review)
- **Detect:** A tab or section set in a different type, ornament, and tone from the rest, with no stated reason. It looks pasted in.
- **Do instead:** One system. If the shift is deliberate, write the reason in DESIGN.md and make the transition obvious. Otherwise merge it back.

### 84. Cover gradient with no brand origin (design review)
- **Detect:** A gradient on the cover or hero whose stops are not taken from the brand. The purple case is already an error (#1). This entry is the rest: a wash that showed up because a cover "needs" a gradient.
- **Do instead:** A flat brand surface, a photo, or type. Two close stops of a brand hue, used once, is the only earned gradient (#1).
