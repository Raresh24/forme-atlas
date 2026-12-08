# Spatial UI — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Spatial UI” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: SaaS, Landing page, Dashboard, Portfolio. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Translucent windows on different depth planes, with shadows and parallax. Space becomes the navigation logic.
Defining traits: depth planes, floating windows, parallax, ornaments, glow hover.
Colour atmosphere: Pastel. Shape language: Rounded. Theme: light.
Imagery direction: Gradient scenes as the “environment”, rounded icons on windows; no full-bleed photography.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Lexend (500), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Inter (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.25 → h1 39.1px (fluid, using clamp()), h2 31.3px, h3 25px, h4 20px, body 16px, small 12.8px. Lexend 500 for 28–44px headings, Inter 15–16px body; dark text on white translucent material.
Palette (HEX): Background #B7B9EE · Surface #F5F7FA · Text #12151C · Accent #0A6FE0 · Accent 2 #30B455 · Muted text #3F4660.
Contrast: text on background 9.7:1; text on surface 17:1; accent on background 2.6:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Dusk scene in a blue–lilac–pink gradient, frosted white windows, system blue and green for actions; cool shadows.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 32px; border 1px solid rgba(255,255,255,.7); shadow 0 30px 60px rgba(30,40,70,.22), 0 2px 6px rgba(30,40,70,.12).
Texture: 70% white translucent material with blur; top edge light.
Core components: Window, Ornament, Tab rail, Depth stack, Pointer glow.
CSS tokens: --bg: #B7B9EE; --surface: #F5F7FA; --text: #12151C; --accent: #0A6FE0; --accent-2: #30B455; --muted: #3F4660.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: Three overlapping windows on separate planes in a bright scene; the active one is in front, the back ones dim and shift with pointer movement.
Navigation: A vertical tab rail attached to the active window edge (ornament); tabs drop below the window on phones.
Grid: Three planes (z: 0, 60, 120px); 360–560px windows, side ornaments.
Arrangement: Layered.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Motion on z and opacity, 420ms, no bounce; 6–10px pointer parallax.
Signature interactions: Windows can be brought forward or sent back; the pointer casts a glow; the side ornament switches content.
Motion tokens: default duration 420ms, easing cubic-bezier(.2,.8,.2,1).
States: hover: window rises in z and a glow follows the pointer; active: scales 2%
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: three planes. Tablet: two planes. Phone: windows become stacked cards with depth simulated by scale and shadow.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Identical shadows on every plane, aggressive 3D rotation, text on translucent ground without contrast, borderless windows.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Windows can be brought forward or sent back; the pointer casts a glow; the side ornament switches content. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
