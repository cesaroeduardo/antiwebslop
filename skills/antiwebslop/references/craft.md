# Craft: what to do instead

Defaults for when the project's tokens and `DESIGN.md` are silent. Cite them in the report as the recommended alternative. Do not apply them. Project values always win.

## Typography

- **Pick by the Design Read, not by habit.** Choose the display face first, for its voice, then a text face that reads well at 15–18px. Inter, Roboto, and Arial are a tell when they are the only display face. A licence is worth it when the page needs its own voice. Webfont pricing usually follows exposure, so a low-traffic product is the cheap case. For a Portuguese-language brand, look at Brazilian foundries before the default catalog. Mono needs a stated reason (data, code, a documented identity). The share image uses the same display face as the site.
- **Pairing patterns that work:**
  - Grotesk display + the same family for text (one family, contrast through weight and size). Good for tools and dev products.
  - Serif or high-contrast display + neutral sans text. Good for editorial, premium, and long-form help.
  - Mono accents (labels, numbers, code) + sans text. Use mono for *data*, not for whole paragraphs.
- **Limit:** at most 2 families (3 if one is mono for data) and 2–3 weights each.
- **Scale:** a ratio scale. 1.2 for dense UI, 1.25–1.333 for marketing. Example at 16px base, 1.25: 12.8 · 16 · 20 · 25 · 31 · 39 · 49 · 61. Use `clamp()` for the top 2 steps.
- **Hero headline:** at least 2.5× body on desktop (1.75× on mobile) and at most about 6rem (96px). It should fit in 3 lines at 1440px and 5 lines at 390px with the primary action still above the fold; if not, shorten the copy before shrinking the type. `line-height` 1.0–1.15; slight negative tracking (−0.01 to −0.03em) on large sizes only, never tighter than −0.04em.
- **Body:** 16–18px, `line-height` 1.5–1.7, measure 60–75 characters (`max-width: 65ch`).
- **Wrap:** titles and headlines use `text-wrap: balance` (`text-balance`); body, leads, captions, footnotes, and short hints use `text-wrap: pretty` (`text-pretty`) so a lone last-line word (widow) does not sit alone. Check tags too: a label that wraps is too long.
- **Numbers:** `font-variant-numeric: tabular-nums` in tables, prices, and stats.

## Spacing and rhythm

- **One scale.** 4px base: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128. No values outside it without a reason.
- **Text budget and respiro.** A hero carries one claim, not a paragraph (about 25 words is already a lot). Do not stack text-only sections: break the run with a real image or illustration. A section that is empty beside the others at 1920px is the other failure. Button size and the gap around it match how important the action is.
- **Dividers are rare.** Space and a surface step first. A divider runs the full width or not at all, and its colour stays quiet against the surface.
- **Proximity beats boxes.** Related items sit close (8–16), groups sit apart (32–64), sections sit far apart (96–128 on desktop).
- **Vary section rhythm by job:** dense proof or logo rows, airy statements, tabular pricing. Do not give every section the same padding and max-width.
- **Mobile:** scale section padding down (about 0.6×) but keep the internal proportions.

## Grid and layout

- 12-column grid at desktop, 4–6 at mobile; content max-width 1120–1280px, text max-width 65ch.
- **Alignment follows VARIANCE.** Low V (1–3) may be fully centered or a strict single column — that is a valid composition, not slop. Mid/high V should lean left-aligned with asymmetric splits; do not force asymmetry onto a page that asked for calm symmetry.
- **Asymmetry on purpose:** 7/5 or 8/4 splits, a headline that spans more columns than its body, an image bleeding off one edge. Asymmetry is the main VARIANCE lever (see [dials](dials.md)).
- Align to a few strong vertical lines. Every element should share an edge with something.
- Full-bleed is for imagery or color fields, not for text. Center short statements and CTAs freely; keep long reading measure left-aligned unless the Design Read chose a centered column.

## Color with intent

- Start from what the brand already has (logo, product UI, existing tokens). Only invent a palette when there is nothing.
- **Structure:** 1 neutral ramp (8–10 steps, slightly tinted toward the brand hue), 1 accent, plus semantic colors (success, warn, error) used only for state.
- **One accent, one job.** The accent marks the primary action and the current state. If everything is accented, nothing is. Do not spend it on uppercase labels. A colour that is not in the logo or the brand assets does not become the primary. One word in a colour nothing else uses is an accident.
- **Shadows.** None, or a low-opacity shadow tinted from the surface. Pure black and heavy blurs read as a default template. Depth can be a surface step instead.
- Define tokens as CSS vars (`--color-bg`, `--color-fg`, `--color-muted`, `--color-accent`, `--color-border`); no raw hex in components.
- Contrast: body text ≥ 4.5:1, large text and UI ≥ 3:1. Check muted gray text especially.
- Dark mode is its own palette (lower chroma, 2–3 surface steps), not an inversion.

## Hierarchy

- One primary thing per viewport. Make the most important element clearly bigger or heavier; demote everything else.
- Use at most 3 levels of emphasis per section (primary, secondary, muted).
- One primary button per view. The primary is a solid brand fill. Secondary actions are an outline or a text link, not a translucent fill.
- **One affordance rule.** On nav, cards, and other UI controls, weight can mean clickable and the underline appears on hover. Inline links in body text keep a non-colour cue at rest (underline or an equivalent): colour alone must not identify a link (WCAG 1.4.1). Hover never lands on something that is not a control. The same link style in every block.
- **Nav.** About 7 top-level destinations, then group or filter ([Laws of UX: choice overload](https://lawsofux.com/choice-overload/)). A menu control has to look like a menu. Text-heavy sections fail [cognitive load](https://lawsofux.com/cognitive-load/): one subject per section.
- In repeating rows or cards, do not stamp the same labeled CTA on every item ("Copy", "Open", "Edit", "View more", "Learn more"). Prefer an icon-only control with a tooltip, a control that appears on row hover, or one section-level action — so the screen stays light. Keep a clear `aria-label` (and live status when needed) when the visible label is hidden.
- Test: blur the screenshot (or squint). You should still see what to read first and where to click.

## Copy and real content

- Headline = what it is + who it is for + why it is different, in ≤ 12 words. Concrete nouns, numbers, and names over adjectives.
- Subhead adds the proof or the mechanism; it does not repeat the headline.
- CTA = verb + object ("Spin a build", "Import matches"). Use the mood that language actually uses for a command (imperative, not a bare infinitive).
- Ask a real reader whether they can say what the product is and why it matters. If they cannot, the copy is not done.
- **Intent slop.** A page may look like the catalog on purpose, because that is what is being sold. Name it. Do not let the page claim a quality the offer does not have.
- Do not invent a wordmark that ends with a period ("Acme.", "Brand."). That trailing-dot lockup is a common LLM branding tic; drop the period.
- Use real data, screenshots, and product names from the repo. If content is missing, write `TODO(content): …` and say so in the reply; never invent testimonials, logos, or metrics.

## Imagery

- Prefer the actual product: UI screenshots, real data visualizations, real photos of the thing. A person is a real photo of that person, or no photo.
- Show screenshots at a readable scale and crop to the part that matters. When the UI is too dense to rebuild, use a cropped image in perspective: title, short description, no decorative numerators, no pure-black shadow.
- On an identity-rich page, video and audio do not wear the browser's control skin. Skin them in the tokens. Inner radius = outer radius − padding.
- Abstract decoration (blobs, meshes, 3D shapes, flat SVG scenes) only when it is part of the documented brand. A generated illustration that is not that identity is still #68.
- The brand's own shapes can lead a hover (a tilt, a crop, a colour the logo already has). Do not invent a motion and call it the brand.

## Motion

- Motion explains change (enter, exit, state). It is not decoration.
- 150–300ms for UI, up to 500ms for large entrances; ease-out for enter, ease-in for exit.
- Animate `opacity` and `transform` only. Guard everything non-essential with `prefers-reduced-motion`.
- Hover and menu changes morph. A state that snaps, or glitches between two items, is unfinished. Do not copy the effect everyone in the field already uses (a stock cursor follower is the usual one). Customise it until it is this brand, or leave it out.
- Offer a way to pause or skip motion that runs on its own, and honour it.
