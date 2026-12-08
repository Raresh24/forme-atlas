# Anti-Design Chaos — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Anti-Design Chaos” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Blog, Landing page. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Rules broken on purpose: overlaps, rotations, colour clashes and inverted hierarchies. Controlled chaos, not an accident.
Defining traits: overlaps, rotations, colour clash, raw type, inverted hierarchy.
Colour atmosphere: Vivid. Shape language: Sharp. Theme: light.
Imagery direction: Raw photographs, screenshots, scans; overlaid with mix-blend-mode; no retouching.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Anton (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Courier Prime (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scale: base 18px, ratio 1.618 → h1 123.4px (fluid, using clamp()), h2 76.2px, h3 47.1px, h4 29.1px, body 18px, small 11.1px. Anton at 80–220px, Courier Prime 18px; extreme sizes side by side, deliberate cropping on headings only.
Palette (HEX): Background #F0F0F0 · Surface #FFFFFF · Text #000000 · Accent #0000FF · Accent 2 #FF00FF · Muted text #555555.
Contrast: text on background 18.4:1; text on surface 21:1; accent on background 7.5:1.
Light grey, pure black, link blue and magenta with yellow flecks; contrast stays high.
Spacing: unit 4px (multiples); density: medium.
Shapes and borders: radius 0; border 2px solid #000000; shadow none.
Texture: No rule: overlaps with mix-blend-mode, cropped text, thick black lines.
Core components: Overlap block, Rotated label, Raw button, Cropped heading, Chaos slider.
CSS tokens: --bg: #F0F0F0; --surface: #FFFFFF; --text: #000000; --accent: #0000FF; --accent-2: #FF00FF; --muted: #555555.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A title cropped by the screen edge, a block rotated −7° over it, a giant button in a corner and diagonal text; DOM order stays linear.
Navigation: Raw underlined-text navigation, placed unexpectedly but always findable; a plain list of links on phones.
Grid: Deliberately broken grid; DOM order stays logical for keyboard and screen readers.
Arrangement: Controlled chaos.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Stepped changes at 100ms, no easing; elements jump abruptly on hover.
Signature interactions: A “chaos level” slider that mixes rotations and overlaps; draggable elements; an “order” button that restores a normal layout.
Motion tokens: default duration 100ms, easing steps(2, end).
States: hover: abrupt colour and rotation change; focus: thick black outline, always visible
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: full overlaps. Tablet: half the rotations. Phone: near-linear layout with a single rotated element per screen.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Hiding essential content, unpredictable tab order, long rotated text, no button to restore order.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A “chaos level” slider that mixes rotations and overlaps; draggable elements; an “order” button that restores a normal layout. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
