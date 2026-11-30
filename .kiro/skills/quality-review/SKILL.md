---
name: quality-review
description: Reviews completed portfolio changes for visual consistency, accessibility, responsive behavior, functionality preservation, performance, and generic AI-looking design patterns.
---

# Quality Review Skill

Use after implementing or significantly changing UI, styles, images, motion, or interactions.

## Review sequence

### 1. Functional integrity
- Do existing routes still work?
- Do navigation links, buttons, forms, and project links work?
- Were APIs, authentication, and integrations left untouched unless requested?
- Are there console errors or broken assets?

### 2. Visual coherence
- Does the result follow `.kiro/steering/visual-direction.md` (or `.agents/project/VISUAL_DIRECTION.md` if using Antigravity)?
- Are colors, typography, spacing, borders, and image treatments consistent?
- Does each section have a composition appropriate to its content?
- Is the light/hope motif used intentionally rather than as a repeated glow effect?

### 3. Anti-generic audit
Flag and improve:
- Repeated hero/card-grid sections.
- Generic SaaS/dashboard patterns.
- Unnecessary gradients, glow, blur, glass panels, and floating decorations.
- Excessive pills, rounded cards, and badges.
- Empty decorative components with no purpose.
- Generic placeholder copy and invented claims.
- Fantasy UI that harms portfolio clarity.

Do not simply add more effects to make a weak layout feel distinctive. Fix hierarchy, composition, content, and imagery first.

### 4. Accessibility
- Semantic landmarks and heading order.
- Keyboard navigation and visible focus.
- Sufficient contrast.
- Labels and alt text.
- Reduced-motion support.
- No essential hover-only behavior.

### 5. Responsive and performance
- Check mobile, tablet, and desktop.
- Check overflow, text wrapping, image crops, and navigation.
- Lazy-load heavy imagery and 3D when appropriate.
- Check layout stability and animation performance.

## Report format
Summarize:
- What was reviewed.
- Issues found and fixed.
- Checks actually run and their results.
- Known limitations or checks not performed.

Never claim visual testing, browser testing, or build success unless actually performed.
