# Pixel Art — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Pixel Art” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Browser game, Portfolio, Education, Landing page. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Visible pixels, a limited palette and a retro-game interface. Every element sits on a strict pixel grid.
Defining traits: chunky pixels, limited palette, game HUD, stepped borders, sprites.
Colour atmosphere: Vivid. Shape language: Sharp. Theme: dark.
Imagery direction: Sprites and tiles drawn on a grid, scaled by integer multiples, never filtered.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Press Start 2P (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace; body — Pixelify Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.25 → h1 39.1px (fluid, using clamp()), h2 31.3px, h3 25px, h4 20px, body 16px, small 12.8px. Press Start 2P at 12–16px in multiples of 4 for headings and HUD; Pixelify Sans 18px for longer text.
Palette (HEX): Background #1A1C2C · Surface #29366F · Text #F4F4F4 · Accent #FFCD75 · Accent 2 #73EFF7 · Muted text #94B0C2.
Contrast: text on background 15.3:1; text on surface 10.3:1; accent on background 11.4:1.
A 16-colour palette: indigo night, golden yellow, cyan; each element uses at most 4 colours.
Spacing: unit 4px (multiples); density: dense.
Shapes and borders: radius 0; border 4px solid #F4F4F4; shadow 4px 4px 0 #000000.
Texture: image-rendering: pixelated; 4px grid; no anti-aliasing on images.
Core components: Pixel button, HUD bar, Dialog box, Inventory slot, D-pad.
CSS tokens: --bg: #1A1C2C; --surface: #29366F; --text: #F4F4F4; --accent: #FFCD75; --accent-2: #73EFF7; --muted: #94B0C2.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A 20×12 game stage at centre, a HUD with hearts and score above, a dialog box below and a D-pad on mobile.
Navigation: A “select option” menu with an arrow cursor; large block buttons and a D-pad on phones.
Grid: 16×16px grid; the game stage is 20×12 cells.
Arrangement: Grid.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Stepped animation at 8 fps; 2–4 frame sprites; no smooth interpolation.
Signature interactions: A grid game controlled by keys or D-pad (collect coins); a live HUD; dialogs with typewriter text.
Motion tokens: default duration 120ms, easing steps(4, end).
States: hover: stepped colour invert; active: border sinks 4px; focus: pixel arrow cursor
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: stage at 4×. Tablet: 3×. Phone: 2× with a virtual D-pad and a two-row HUD.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Smooth gradients, blur shadows, soft fonts, fractional scaling, more than 16 colours.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A grid game controlled by keys or D-pad (collect coins); a live HUD; dialogs with typewriter text. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
