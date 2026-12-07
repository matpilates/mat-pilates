# MAT Pilates Repository Guide

This file contains repository-specific guidance. Follow global Codex guidance for general working practices.

## Product and source of truth

- Treat `README.md` as the source of truth for stable product context. Treat the GitHub Project and its linked Issues as the source of truth for the current delivery stage and work status.
- Keep the user-facing experience and approved product copy in Spanish.
- Store approved commercial content and the class catalog in `src/lib/site-content.ts`. Keep published weekly availability and its derived summaries in `src/lib/schedule-content.ts`; do not duplicate schedule data.
- Do not invent or alter commercial data, schedules, contact details, or other business information without approved input.

## Source layout and implementation

- Keep application routes, layouts, and route-specific UI in `src/app/`.
- Place reusable UI components in `src/components/`.
- Place shared utilities and application logic in `src/lib/`.
- Store publicly served static assets in `public/`.
- Record durable project decisions and supporting material in `docs/`.
- Keep route-specific code close to its route; extract code to `components` or `lib` only when it is reused or has a clear shared responsibility.
- Keep `lib` independent from presentation concerns where practical.
- Prefer small, explicit modules and preserve the responsibilities of these directories.

## Design system

- Use [MAT — Foundations](https://www.figma.com/design/IcAaBXTryXYQLsFBIp5YgY/MAT-Pilates?node-id=66-10) and `docs/design-system.md` as the design references for visual tokens and typography.
- Treat values marked `TBD` as unresolved. Do not infer, substitute, or implement them until they are confirmed.
- Do not treat the target design-system documentation as evidence that its tokens are already implemented in source code.

### Figma typography

- Use Figma Desktop for text and text styles that require the locally installed Neue Montreal family. Verify the exact Regular, Medium, or Bold style before editing. Do not substitute another font or weight.
- Use the official Figma connector for layout, components, colors, variables, prototyping, and other non-typographic work.
- Do not write to the original MAT Foundations file without explicit authorization.

## Workflow

- Maintain `main` for authorized changes. Pull requests are optional.
- Validate changes before pushing. Follow [the maintenance runbook](docs/delivery-runbook.md).
- Run `git diff --check` for documentation. For code changes, run lint, build, and focused tests. Run the visual suite when the UI changes.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
