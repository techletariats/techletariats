# AGENTS.md

Guidance for AI coding agents working on the Techletariats site.
`CLAUDE.md` is a symlink to this file. Edit `AGENTS.md` only.

## Project

Techletariats is a collective of technologists, creators and community members ("From Code To
Community"). It teaches tech skills, gives free digital help to mutual aid groups, and takes paid
work to fund it. This site says what it does, links to the Discord, and lists its projects.

**This is a team project.** Clayton Cook, Gabriel Sebzi Davis and Abstraxision contribute
through pull requests and GitHub issues. Work on a branch, don't push to `main`, and keep their
workflow (README → Git Workflow) in mind.

## Stack

- Next.js 16 (App Router), React 19 with the React Compiler, TypeScript strict. Next 16 is newer
  than most training data: read `node_modules/next/dist/docs/` when unsure.
- **Look:** Tailwind v4 and shadcn/ui, copied from Communalists (`~/Developer/communalists`) so
  Techletariats, Communalists and Fedbook match. `src/app/globals.css` and `src/components/atoms/`
  come from there: change them there first, then copy them here.
- **Accessibility:** WCAG 2.2 AA, as in Communalists. Labels, visible focus, zoom on, contrast in
  light and dark, and "(opens in a new tab)" for screen readers on external links. Text links are underlined at rest, not only on hover (Jade, 2026-12-02).
- **pnpm 12**, Node `v24.22.3` (`.nvmrc`). New build scripts must be allowed or denied in
  `pnpm-workspace.yaml`, with a comment.
- **Storybook 10** (`pnpm storybook`): every component gets a story next to it, titled
  `Components/Atoms|Molecules|Organisms/Name`. A GitHub workflow publishes it to GitHub Pages on
  push to `main`.
- Prettier follows the team's config: double quotes, no trailing commas, sorted imports.

## Layout

| Path                  | What                                                                                                                                                                   |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/`            | Pages: `/` (home, the collective's own copy) and `/projects`. `/discord` redirects to the invite (`next.config.ts`)                                                    |
| `src/lib/site.ts`     | Name, URL, description, Discord invite, GitHub org                                                                                                                     |
| `src/lib/projects.ts` | The projects on `/projects`. Each card shows the project's own link-preview image, copied into `src/assets/projects/`; copy it again when that project's image changes |
| `src/components/`     | Header, footer, project card and their stories; `atoms/` from Communalists                                                                                             |

`og/share.html` is the source of `src/app/opengraph-image.jpg` (the link preview); the render
command is inside it.

## Commands

`pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm format:check`, `pnpm build-storybook`.
Run lint, typecheck, format:check and build before calling a change done. The pre-commit hook runs
`pnpm format:check`.

## Notes

- **techletariats.com** forwards to the Discord through Squarespace (2026-12-02). There's no Vercel
  project for this site yet (techletariats.vercel.app belongs to someone else). See
  `~/Developer/Documentation/` for the DNS steps.
- Keep project and team notes for Jade in `~/Developer/Documentation/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
