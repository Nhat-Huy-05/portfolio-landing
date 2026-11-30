---
inclusion: auto
name: visual-direction
description: Art direction, design system, palette, typography, image guidelines, and layout principles for THE FORGOTTEN KINGDOM portfolio theme
---

# Visual Direction — Hope in the Darkness

## Art direction
A restrained medieval dark-fantasy world with a subtle Soulslike atmosphere: ancient, melancholic, mysterious, monumental, and contemplative. The influence is atmospheric—not a reproduction of any specific game.

Combine:
- Cinematic environmental imagery: ruined castles, forgotten roads, stone halls, distant towers, old libraries, weathered architecture.
- Restrained editorial interface: typography, carefully spaced content, subtle parchment surfaces, fine borders, and deliberate composition.
- A recurring source of warmth: candlelight, a distant sunrise, a small golden glow, or light entering through ruins.

Avoid turning every screen into a dark stone texture. Contrast atmospheric imagery with calm, readable content areas.

## Emotional balance
Darkness communicates mystery, history, solitude, and scale. Light communicates hope, direction, growth, and connection. Use light as a meaningful accent rather than a constant glow effect.

The overall mood is **wonder and quiet determination**, not horror, aggression, or oppressive gloom.

## Palette reference
These are starting tokens, not rigid values. Inspect the existing design and tune for contrast and consistency.

| Token | Hex | Intended use |
|---|---|---|
| Obsidian | `#151719` | Main dark background |
| Dark Stone | `#292B29` | Secondary surfaces |
| Old Wood | `#493A2C` | Warm dark surface |
| Antique Gold | `#A68B5B` | Important accents, focus, fine details |
| Parchment | `#B9B0A0` | Warm text and light surfaces |
| Forest Mist | `#64736A` | Muted secondary accent |

Use a limited palette. Do not introduce extra accent colors without a clear reason. Maintain sufficient text contrast.

## Typography
Suggested direction:
- Display headings: Cinzel or Cormorant Garamond.
- Body/UI: Inter or Lora.

Check whether fonts are already installed or configured before adding new ones. Use decorative serif typography selectively. Body text, labels, navigation, and project descriptions must remain easy to scan.

## Image direction
Images should feel like parts of one world, not unrelated fantasy wallpapers.
- Hero: expansive ancient kingdom, distant castle or monumental architecture, layered fog, a restrained warm light source, and negative space for text.
- About: old library, candlelit study, weathered books, or quiet interior.
- Skills: subtle artifact/relic visual language; the skill names and proficiency context remain explicit and factual.
- Projects: real project screenshots take priority. A map or location motif may frame them but must not replace evidence of the actual work.
- Contact: a quiet warm-lit interior, letter/raven motif, or distant light.

Image requirements:
- Prefer coherent lighting, grading, and visual language across assets.
- Avoid obvious stock-photo collages, unrelated AI fantasy scenes, illegible text embedded in images, watermarks, and fake logos.
- Do not generate fake screenshots of the actual projects.
- Keep enough negative space wherever text overlays imagery.
- Use meaningful alt text for informative images; decorative images should not create redundant screen-reader output.

## Layout principles
- Use varied compositions based on content; do not force every section into the same template.
- Establish a clear grid, consistent spacing scale, and intentional alignment.
- Allow some sections to be expansive and cinematic, while others are compact and editorial.
- Use asymmetry only when it improves composition and remains balanced.
- Use borders, ornaments, dividers, and parchment textures sparingly.
- Keep navigation recognizable and predictable.
- Avoid excessive rounded cards. Prefer a mix of open layouts, framed content, editorial columns, and occasional cards when they genuinely help.

## Motion and depth
Motion should feel slow, deliberate, and atmospheric—not busy.
Good candidates:
- Gentle fog or layered parallax.
- Subtle text reveal and scroll entrance.
- Restrained candle/light flicker.
- Fine dust or ember movement at low density.
- Small transitions between sections.
- Carefully chosen hover/focus feedback.

3D is optional and should be used in one or two meaningful places at most. It must not block content or navigation. Prefer a performant static fallback.

## Hard boundaries
- No game HUD, health bars, stamina bars, fake XP, fake inventory, or quest tracker UI.
- No copied FromSoftware logos, game marks, recognizable UI, characters, or proprietary assets.
- No neon cyberpunk palette, default purple-blue gradient, glassmorphism-everywhere, or random glow.
- No visual effect that reduces legibility or makes the site feel like a game menu.
