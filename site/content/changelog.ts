/**
 * Site changelog. English is the source. The site localizes version notes under
 * `changelog.notes` in each locale file. Add newest first.
 * `month` is derived from `date` (YYYY-MM) for the filter.
 */
export type ChangelogEntry = {
  id: string;
  /** ISO date YYYY-MM-DD */
  date: string;
  /** Semver when this note ships a tagged cut; omit for site-only notes */
  version?: string;
  title: string;
  /** Short bullets; plain text, no markdown */
  items: string[];
};

export const changelog: ChangelogEntry[] = [
  {
    id: '1.0.0',
    date: '2026-12-08',
    version: '1.0.0',
    title: 'Version 1.0: catalog, verdicts, and lint from a design review',
    items: [
      'The catalog is 84 anti-patterns. New entries 69–84 cover nav overload, mixed icon styles, border overuse, black shadows, translucent buttons, hover on non-clickable elements, native media controls, a tag repeated on every card, a hero that will not stop, a missing share image, colour or type that is not the brand, unnatural action labels, nested radius, borrowed cursors, a section in another identity, and a cover gradient with no brand origin.',
      'Tightened #24 (label volume), #25 (counters only when the count matters), #32 (dashes in headlines and microcopy), #42 (product shots in perspective), #43 (tinted icon tiles), #67 (small text, now a warning, including captions), and #68 (generated portraits and flat SVG). #6 keeps the neon-on-black ban, with an exception only for a documented identity.',
      'Verdicts are named: slop, bland, intent slop, and legitimate deliberate choice. A page with nothing to cut can take a short list of concrete refinements. It does not get praise.',
      'Link affordance stays WCAG 1.4.1. Nav and UI controls use weight, with underline on hover. Inline links in body text keep a non-colour cue at rest.',
      'Visual QA adds 1920×1080 and a bug pass: clipping, empty sections, widows in small text, broken links, overlapping labels, a menu hover that glitches, and a native video bar.',
      'Repertoire: a curated gallery, about ten favourites, a note on what repeats, then two or three moves. Premium candidates 16–20 are an audience-mode switch, a worked bento, product UI in perspective, grouped nav with filters, and a brand-derived hover. Inbox rows R14–R18 are saved, not mined. They stay candidates until an eval run.',
      'slop-lint is 67 rules. New: black-shadow, opacity-button, native-controls, hover-non-clickable, border-overuse, repeated-tag, missing-og, nested-radius, icon-style-mix, hero-word-budget. missing-wrap is now a warning and also covers captions and footnotes. Nav link counts, native selects, and purple-only gradient detection stay as they were. There is no svg-placeholder rule; the site no longer cites one.',
      'The WIP notice is gone. An expert-review thread is an accepted source beside a validation run. It does not replace a scored run, and it does not authorize naming the reviewed sites. Fictional-data disclaimers stay: honesty rules win over a struck-through annotation.',
    ],
  },
  {
    id: '2026-11-17-preserve-design-system',
    date: '2026-11-17',
    title: 'Context before replacing design-system decisions',
    items: [
      'Catalog matches and lint severity alone no longer authorize replacing inherited tokens or shared patterns on any surface',
      'Require contextual evidence, a concrete failure, and authorized scope; prefer local fixes using existing tokens',
      'Preserve uncertain brand decisions and document confirmed exceptions without excusing accessibility or content-honesty failures',
      'Added paired review scenarios for intentional brand choices, starter defaults, and local accessibility fixes; no blind A/B results claimed',
    ],
  },
  {
    id: '2026-10-22-site-changelog',
    date: '2026-10-22',
    title: 'Changelog page on the site',
    items: [
      'New /changelog page with search and a month filter',
      'Linked from the header and the footer on every locale',
    ],
  },
  {
    id: '0.1.0',
    date: '2026-10-21',
    version: '0.1.0',
    title: 'First public cut',
    items: [
      'Skill folder with anti-pattern catalog, craft rules, and a per-project DESIGN.md brief',
      'Zero-dependency slop-lint with file:line output and optional Cursor post-write hook',
      'Blind A/B eval kit (rubric + protocol); no scored runs logged yet',
      'Install paths for Cursor, Codex, Claude Code, Grok, and npx skills',
      'Marketing site in English, Brazilian Portuguese, French, and Spanish',
    ],
  },
];

export const changelogMonths = (): string[] => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const e of changelog) {
    const m = e.date.slice(0, 7);
    if (!seen.has(m)) {
      seen.add(m);
      out.push(m);
    }
  }
  return out;
};
