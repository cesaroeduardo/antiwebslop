# DESIGN.md contract

Credit: [getdesign.md](https://getdesign.md/).

## One DESIGN.md per project

- Location: repo root `DESIGN.md` (or `docs/DESIGN.md` if the project keeps docs there). In a monorepo, one per app that has its own brand; shared packages link to it.
- Do not create or update the project's `DESIGN.md`. If it is missing and the audit needs one, say so in the report and point at [the template](../templates/DESIGN.template.md).
- It describes **this project**. Cross-project defaults live in this skill, not in a project file.

## Required sections (in order)

1. Product truth (users, purpose, constraints, success) · 2. Design Read and surface types · 3. Visual direction and project bans · 4. Color tokens (with the `design-tokens` block) · 5. Typography · 6. Spacing and layout · 7. Components · 8. Motion · 9. Imagery and content · 10. Do / Don't · 11. Decision log · 12. References

## Rules

- Hex values or CSS variables, never adjectives alone ("warm gray" → `--color-muted: #8A857D`).
- One accent per surface, with its job written down. Tokens come from the logo and brand assets. The share image uses the site's display face.
- Every rule has a *why* in one line.
- Keep the `design-tokens` block current: `fonts:`, `colors:` (hex), `radii:`, comma-separated. `slop-lint` uses it to flag off-system values (`token-font`, `token-color`, `token-radius`); the lint skips the check when the block is missing.
- When code tokens and DESIGN.md disagree, code is the truth for what ships today. Report the disagreement and recommend which side should change. Do not edit either, and do not restyle.
- A catalog match or missing brand documentation does not authorize replacing existing tokens. Follow the contextual evidence and scope check in [SKILL.md](../SKILL.md#source-of-truth-read-in-this-order-earlier-wins-on-conflict). Record confirmed intent with its source, the observed failure, and the scope of any authorized change; never invent a rationale to justify a token.

## Read order (earlier wins on conflict)

1. Existing tokens and design system in code (theme, CSS vars, Tailwind config, component kit)
2. The project's `DESIGN.md`
3. This skill's defaults

## When to update

After a durable decision (a token, a ban, a composition rule, a dial change for a surface): put the proposed section text and a decision-log entry in the report. See [decision-log](decision-log.md). Do not write the file.
