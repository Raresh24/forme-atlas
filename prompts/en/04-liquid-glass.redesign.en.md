# Liquid Glass — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Liquid Glass” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, SaaS, Portfolio, Shop. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Translucent panels, refraction and light flowing over a colourful ground. The interface feels like a moving glass object.
Defining traits: frosted glass, refraction, backdrop blur, specular edges, colourful backdrop, depth.
Colour atmosphere: Vivid. Shape language: Rounded. Theme: dark.
Imagery direction: Gradient-made orbs and soft shapes; no detailed photography that would add noise under blur.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Sora (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — DM Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.25 → h1 39.1px (fluid, using clamp()), h2 31.3px, h3 25px, h4 20px, body 16px, small 12.8px. Semi-bold Sora for 40–64px headings, DM Sans for body; white type with a faint shadow for contrast over glass.
Palette (HEX): Background #12142B · Surface #262B55 · Text #F7F8FF · Accent #FF8A5B · Accent 2 #5BC8FF · Muted text #B6BBDD.
Contrast: text on background 17.1:1; text on surface 12.7:1; accent on background 7.8:1.
Deep indigo ground with orange, pink and cyan orbs; glass is white at 10–18% opacity with a 28% white edge.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 28px; border 1px solid rgba(255,255,255,.28); shadow 0 18px 50px rgba(5,8,30,.45), inset 0 1px 0 rgba(255,255,255,.35).
Texture: Glass: rgba(255,255,255,.10) fill + backdrop-filter blur(24px) saturate(160%).
Core components: Glass card, Glass dock, Lens, Segmented control, Toast.
CSS tokens: --bg: #12142B; --surface: #262B55; --text: #F7F8FF; --accent: #FF8A5B; --accent-2: #5BC8FF; --muted: #B6BBDD.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: One large central glass panel over three coloured orbs; a floating dock below and a lens panel that can be dragged across the backdrop.
Navigation: A floating glass dock at the bottom with icons that magnify on hover; stays bottom-anchored at 56px on phones.
Grid: Floating panels on 2–3 layers, no rigid grid.
Arrangement: Layered.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Slow, fluid motion (360ms), orbs drifting over 20–30s; glass responds to pointer position.
Signature interactions: A glass lens dragged over the backdrop; refraction/blur slider; dock magnification; panels that flip on tap.
Motion tokens: default duration 360ms, easing cubic-bezier(.22,1,.36,1).
States: hover: specular edge brightens and the panel lifts 4px; active: blur increases
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: central panel plus lens. Tablet: stacked overlapping panels. Phone: single column, blur lowered to 14px for performance, bottom dock.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Glass on white, text under 14px over glass, more than three blur layers, solid borders.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A glass lens dragged over the backdrop; refraction/blur slider; dock magnification; panels that flip on tap. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
