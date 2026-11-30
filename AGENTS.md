# Project Agent Instructions — THE FORGOTTEN KINGDOM

These instructions apply to every AI agent working in this repository.

## 1. Read before acting

Before planning, editing, or generating UI:

1. Read this file completely.
2. Read `.kiro/steering/project-brief.md` (or `.agents/project/PROJECT_BRIEF.md` if using Antigravity).
3. Read `.kiro/steering/visual-direction.md` (or `.agents/project/VISUAL_DIRECTION.md` if using Antigravity) when the task touches design, layout, imagery, styling, or animation.
4. Read the relevant skill `SKILL.md` under `.kiro/skills/` (or `.agents/skills/` if using Antigravity). Skills are task-specific procedures; apply all relevant ones.

Do not ask the user to repeat project context already documented here. If a requested change conflicts with a documented rule, explain the conflict briefly and prefer the documented project direction unless the user explicitly overrides it.

## 2. Project identity

This is a professional developer portfolio presented through the atmosphere of an ancient, forgotten fantasy kingdom. Its emotional idea is **hope and light within darkness**. It may carry a restrained Soulslike influence in atmosphere and world-building, but it must remain an original portfolio—not a game interface, fan page, or imitation of a specific game's assets or branding.

The site should feel authored, intentional, atmospheric, and credible. The visitor must quickly understand who the developer is, what they can do, what they have built, and how to contact them.

## 3. Anti-generic design rules

Do not produce generic AI-generated landing-page patterns. In particular, avoid:

- Repeating the same centered heading + subtitle + three-card grid in every section.
- Arbitrary gradients, glowing blobs, glassmorphism, excessive blur, neon accents, and decorative effects without a clear purpose.
- Random floating circles, meaningless particles, generic dashboard panels, and decorative shapes used to fill empty space.
- Excessive pill badges, rounded cards, oversized buttons, and identical card components everywhere.
- Fake metrics, fake testimonials, invented clients, invented experience, or placeholder project claims.
- Generic copy such as “Crafting digital experiences” unless the user explicitly asks for it.
- RPG HUD elements such as health/stamina bars, fake levels, inventory screens, quest trackers, or game-like stats as the primary navigation.
- Directly copying recognizable layouts, symbols, names, artwork, UI, or branding from FromSoftware games.

Every visual element must have a reason: hierarchy, storytelling, navigation, content grouping, feedback, or atmosphere. If an element has no clear purpose, remove it.

## 4. Professional usability is non-negotiable

- Prioritize readable content, clear navigation, accessible contrast, keyboard access, and responsive behavior.
- The portfolio must remain understandable without animations, 3D, or decorative imagery.
- Use semantic HTML and accessible labels.
- Respect `prefers-reduced-motion`.
- Never sacrifice project details, links, or contact information for visual atmosphere.
- Do not hide essential information behind hover-only interactions.

## 5. Protect the existing application

Before changing code, inspect the existing structure, dependencies, routes, components, styles, and current behavior.

- Preserve existing functionality, routing, metadata, forms, links, and integrations unless the user explicitly asks to change them.
- Do not replace the app architecture or install a new library without a clear need.
- Reuse existing components and conventions where appropriate.
- Avoid broad refactors for a visual task.
- Do not delete or overwrite user work, assets, or configuration without explicit approval.
- Never invent API behavior, project content, credentials, or environment variables.
- If a change may affect functionality, identify the risk and verify it.

## 6. Work protocol

For each task:

1. Identify the requested outcome and scope.
2. Inspect the relevant existing files before proposing changes.
3. State a concise implementation plan when the task is non-trivial.
4. Make the smallest coherent set of changes.
5. Check responsive layouts and relevant interaction states.
6. Run available lint, type-check, build, or tests where practical.
7. Report exactly what changed, what was verified, and anything not verified.

Do not claim a test passed unless it was actually run and passed. If a command cannot run, state why.

## 7. Decision hierarchy

When making decisions, use this order:

1. User's latest explicit instruction.
2. Existing application behavior and architecture.
3. This project's documented brief and visual direction.
4. Relevant skill instructions.
5. Agent preference.

Do not treat an aesthetic preference as permission to change application behavior.

## 8. Communication

Be concise and concrete. Ask a question only when an important ambiguity blocks safe progress. Otherwise make a conservative, reversible choice and explain it. Do not repeatedly restate the entire design brief in every response.
