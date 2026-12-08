# Visual QA with Playwright CLI

Credit: [Playwright CLI](https://playwright.dev/agent-cli/introduction). Any browser
screenshot tool works (Cursor browser tools, Playwright MCP); the viewports and report format are what matter.

## Setup (once per machine)

```bash
npm install -g @playwright/cli
playwright-cli install-browser chromium
```

## Capture

```bash
playwright-cli open http://localhost:3000
playwright-cli resize 1920 1080 && playwright-cli screenshot
playwright-cli resize 1440 900  && playwright-cli screenshot
playwright-cli resize 768 1024  && playwright-cli screenshot
playwright-cli resize 390 844   && playwright-cli screenshot
playwright-cli snapshot          # accessibility tree, for focus/labels review
```

`screenshot` captures the viewport. For long pages, also capture below the fold: scroll with
`playwright-cli mousewheel 0 900` and screenshot again, or take one full-page shot through
`playwright-cli run-code` with `page.screenshot({ fullPage: true })` (check `playwright-cli --help run-code` for the exact form).

| Name | Size |
|---|---|
| Large desktop | 1920×1080 |
| Desktop | 1440×900 |
| Tablet | 768×1024 |
| Mobile | 390×844 |

## What to flag

- **Layout:** clipping, horizontal overflow, sticky elements covering content or focus, broken grid at tablet. At 1920×1080, text clipped by the viewport and sections that go empty beside their neighbours.
- **Hierarchy:** no clear first read (blur test), competing primary buttons, headline and CTA below the fold on mobile.
- **Type:** widow (lone last-line word) on titles, leads, tags, captions, and footnotes at 1920, 1440, and 390; missing `text-balance` / `text-pretty`. A link that breaks mid-word under a button row.
- **Bugs, not taste:** overlapping chart or axis labels, a menu hover that glitches instead of morphing, a control that does not match the rest of the icon set, a native video bar on an identity-rich page.
- **Slop:** anything from the [anti-pattern catalog](anti-patterns.md) that the lint cannot see: default centered-everything without a dial/Design Read reason, identical section rhythm, icon soup, stock imagery, uniform card look. Intentional centered/low-V layouts are not slop.
- **A11y:** low contrast, invisible focus, motion without reduced-motion support.
- **Dials:** does the screenshot match the stated V/M/D? (see [dials](dials.md))

## Report

Write findings the way you’d say them out loud: blunt, specific, no “perhaps we could…”, no em dashes. Name the failure, then the fix. Keep design terms in English; prefix font names (“the typeface …”).

```text
## Desktop 1440×900
- [high] Primary and secondary look the same weight. The secondary is winning the fight. Make it a text link.
## Mobile 390×844
- [critical] Headline is 7 lines and the CTA is below the fold. Shorten the copy first; only then drop a type step.
```

Severity: `critical` (broken or unusable) · `high` (slop or hierarchy failure) · `medium` · `nit`.
Put the recommended fix in the report. Do not edit the page, and do not re-capture an after you did not make.
