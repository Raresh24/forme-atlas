# Technical Blueprint — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Technical Blueprint” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, SaaS, Education, Dashboard, Landing page. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Cyanotype blue, hairlines, dimensions and annotations. The interface looks like the drawing of a machine being designed.
Defining traits: hairlines, dimension marks, annotations, blueprint blue, graph-paper grid, schematics.
Colour atmosphere: Mono / neutral. Shape language: Sharp. Theme: dark.
Imagery direction: Vector drawings: plans, sections, exploded views; no photography.
The direction must be visible on the first screen without explanation.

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
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A drawing sheet with an object in top view, dimension lines around it, a notes column on the right and a title block below.
Navigation: A sheet index in the margin (A1, A2…), a title block with the page name; a sheet list in the menu on phones.
Grid: A drawing sheet with a title block: drawing area plus an annotation column.
Arrangement: Grid.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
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
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: sheet plus notes column. Tablet: notes beneath. Phone: scaled-down drawing with pinch zoom, notes in an accordion.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Gradients, shadows, warm colour, sub-1px lines on regular screens, colour photography.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A measuring tool showing dimensions on hover; toggleable layers (structure, dimensions, notes); sheet zoom. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
