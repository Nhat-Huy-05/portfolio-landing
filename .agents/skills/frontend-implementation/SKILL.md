---
name: frontend-implementation
description: Implements portfolio UI in the existing Next.js, React, and Tailwind codebase with minimal, safe changes and preserved functionality.
---

# Frontend Implementation Skill

Use when building or modifying React components, Next.js pages, layouts, styles, navigation, or responsive UI.

## Before editing
1. Inspect `package.json`, route structure, relevant components, styles, and existing conventions.
2. Determine whether the project uses App Router or Pages Router; do not guess.
3. Identify existing reusable components and installed dependencies.
4. Trace any existing behavior affected by the requested change.
5. Read the project brief and relevant design references.

## Implementation rules
- Follow the existing architecture and naming conventions.
- Prefer small, composable components with clear responsibilities.
- Reuse existing dependencies; do not install a package just because it is familiar.
- Keep content/data separate from presentation where appropriate.
- Use semantic HTML and accessible controls.
- Use `next/image` for local/remote images when compatible with the project's configuration.
- Avoid unnecessary client components; keep server rendering where appropriate.
- Do not add fake functionality, dead buttons, placeholder links, or decorative controls that look interactive.
- Do not use arbitrary values everywhere when a consistent spacing/color token can be used.
- Avoid giant components that combine unrelated sections and interactions.

## Preserve behavior
For UI-only tasks, do not alter APIs, authentication, database access, server actions, form submission logic, route behavior, or environment configuration unless explicitly requested.
If a visual change requires touching behavior, explain why and keep the change narrowly scoped.

## Responsive requirements
Check at minimum:
- Small mobile width.
- Typical mobile width.
- Tablet width.
- Desktop width.

Prevent horizontal overflow, clipped content, overlapping navigation, unreadable text, and hover-only functionality.

## Verification
Run the project's available scripts where practical:
- lint
- typecheck (if defined)
- tests (if defined)
- production build

Do not invent script names. Inspect `package.json` first. Report commands that were not run.
