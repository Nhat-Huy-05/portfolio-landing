---
name: motion-and-interaction
description: Designs and implements restrained 2D motion, scroll effects, transitions, parallax, micro-interactions, and optional 3D accents for the portfolio.
---

# Motion and Interaction Skill

Use when adding animation, transitions, scroll-triggered effects, parallax, interactive visual elements, or 3D scenes.

## Direction
Motion should support the feeling of exploring an ancient world and moving toward light. It should be deliberate, subtle, and low-density.

## Preferred order
1. CSS transitions and keyframes for simple effects.
2. Existing animation library if already present.
3. Motion/GSAP only when the interaction genuinely needs it and the dependency is justified.
4. Three.js / React Three Fiber / Spline only for a meaningful 3D feature—not as decoration by default.

Do not install a new animation or 3D dependency without checking the current stack and explaining the need.

## Motion rules
- Keep movement slow and restrained; avoid constant motion across the whole viewport.
- Avoid excessive particles, flashing, rapid scaling, bouncing, and dramatic camera movement.
- Do not animate every element on scroll.
- Avoid scroll hijacking and interactions that prevent normal browsing.
- Keep hover effects subtle and provide visible keyboard focus states.
- Ensure content is visible and usable if animation fails or is disabled.
- Respect `prefers-reduced-motion`; provide a reduced-motion experience.
- Avoid large layout shifts caused by animation.
- Clean up event listeners, observers, animation frames, and WebGL resources correctly.

## 3D rules
- Use 3D only when it adds a meaningful sense of place or interaction.
- Limit the site to one or two major 3D moments.
- Lazy-load heavy scenes and provide a static fallback.
- Do not make navigation or essential content depend on WebGL.
- Check performance on mobile and lower-powered devices.

## Validation
Check reduced-motion behavior, keyboard access, touch devices, mobile performance, and the no-JavaScript/static fallback where applicable.
