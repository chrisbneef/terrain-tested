# Terrain Tested development guide

## Project objectives

Terrain Tested is an independent AMSOIL dealership website. Prioritize technical accuracy, customer trust, accessibility, performance, maintainability, and search engine discoverability.



Preserve the existing static Astro architecture unless an architectural change is explicitly requested.

## Project guidance

- Read `DESIGN.md` for visual conventions and `BRANDSCRIPT.md` for voice, dealer facts, and messaging rules.
- Apply these rules to visible copy, metadata, structured data, and crawler text.
- Consult relevant references in `.claude/skills/` when appropriate.
- Identify conflicts between existing documentation and requested changes rather than silently resolving them.

## Architecture and content

- Centralize shared business details, navigation, domain settings, and dealer-tagged AMSOIL destinations in `src/site.config.mjs`.
- Use `src/layouts/Base.astro` for shared layout and metadata.
- Keep application content in `src/data/applications.mjs`.
- Keep Field Notes in `src/content/notes/` and follow `src/content.config.ts` for frontmatter.
- Preserve published slugs and trailing-slash URLs. Check inbound links and plan redirects when URL changes are intentional.
- Reuse existing Astro components, CSS tokens, and image optimization workflows.
- Preserve semantic markup, responsive layouts, keyboard accessibility, and reduced-motion behavior.
- Minimize client-side JavaScript and avoid unnecessary dependencies.

## Technical and editorial accuracy

- Never invent lubricant specifications, test results, certifications, compatibility recommendations, warranty terms, or service intervals.
- Distinguish manufacturer claims from independently verified evidence and engineering interpretations.
- Use authoritative, traceable sources for technical claims.
- Identify uncertainty and request verification when adequate supporting information is unavailable.
- Preserve the independent AMSOIL dealer identity, required dealer badge, and dealer attribution.
- Do not imply that Terrain Tested is AMSOIL corporate or an official manufacturer website.
- Do not alter dealer-tagged destinations or compliance-related functionality without authorization.

## Development environment

- Ubuntu 22.04 under WSL 2.
- Node.js 24, managed through NVM.
- npm with `package-lock.json`.
- VS Code with Astro and Codex extensions.
- Use `npm ci` for reproducible dependency installations.
- Use `npm run dev` for development.
- Use `npm run build` to verify production output.
- Use `npm run preview` to inspect the compiled website.
- Run `npm run topo` only when modifying or regenerating the topographic artwork.

## Git and deployment safety

- Check the current branch and working tree before making changes.
- Use `toby-dev` or an explicitly authorized feature or maintenance branch.
- Never modify the production branch without explicit authorization.
- Never commit, push, merge, rebase, force-push, or deploy without explicit authorization for that operation.
- Do not discard or overwrite existing user changes.
- Keep unrelated changes separate.
- Do not install, upgrade, or remove dependencies without authorization.
- Keep credentials, private dealer references, environment files, and local development notes out of commits.

## Verification

- Inspect relevant source files before making changes.
- Keep modifications focused on the requested task.
- Run a production build after functional or content changes unless instructed otherwise.
- Check affected routes, internal links, images, metadata, and responsive behavior as applicable.
- For domain or release changes, verify draft status, robots directives, sitemap, and canonical URLs.
- Review the final Git diff and working tree.
- Report modified files, tests performed, unresolved concerns, assumptions, and recommended follow-up actions.
- Never claim that a test passed unless it was actually performed.
