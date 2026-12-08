# Technical Blueprint — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Technical Blueprint” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, SaaS, Education, Dashboard, Landing page. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Cyanotype blue, hairlines, dimensions and annotations. The interface looks like the drawing of a machine being designed.
Defining traits: hairlines, dimension marks, annotations, blueprint blue, graph-paper grid, schematics.
Colour atmosphere: Mono / neutral. Shape language: Sharp. Theme: dark.
Imagery direction: Vector drawings: plans, sections, exploded views; no photography.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Barlow Condensed (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Share Tech Mono (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scale: base 16px, ratio 1.25 → h1 39.1px (fluid, using clamp()), h2 31.3px, h3 25px, h4 20px, body 16px, small 12.8px. Uppercase Barlow Condensed 600 for headings, Share Tech Mono 14px for annotations and values.
Palette (HEX): Background #0A3A73 · Surface #0E4A8F · Text #E8F1FF · Accent #FFD84D · Accent 2 #7FD6FF · Muted text #A9C4E8.
Contrast: text on background 9.9:1; text on surface 7.7:1; accent on background 8.1:1.
Blueprint blue, blue-white lines and a yellow accent for the selected element.
Spacing: unit 8px (multiples); density: very dense.
Shapes and borders: radius 0; border 1px solid rgba(232,241,255,.6); shadow none.
Texture: 8px and 64px graph grid (lines at 8% and 16%); dashed lines for dimensions.
Core components: Title block, Dimension line, Callout, Layer toggle, Measure tool.
CSS tokens: --bg: #0A3A73; --surface: #0E4A8F; --text: #E8F1FF; --accent: #FFD84D; --accent-2: #7FD6FF; --muted: #A9C4E8.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A drawing sheet with an object in top view, dimension lines around it, a notes column on the right and a title block below.
Navigation: A sheet index in the margin (A1, A2…), a title block with the page name; a sheet list in the menu on phones.
Grid: A drawing sheet with a title block: drawing area plus an annotation column.
Arrangement: Grid.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Lines that “draw” (stroke-dashoffset) over 600ms; dimensions appearing on hover.
Signature interactions: A measuring tool showing dimensions on hover; toggleable layers (structure, dimensions, notes); sheet zoom.
Motion tokens: default duration 240ms, easing linear.
States: hover: dimensions and guides appear; active: the object highlights in yellow
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: sheet plus notes column. Tablet: notes beneath. Phone: scaled-down drawing with pinch zoom, notes in an accordion.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Gradients, shadows, warm colour, sub-1px lines on regular screens, colour photography.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A measuring tool showing dimensions on hover; toggleable layers (structure, dimensions, notes); sheet zoom. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
