# Memphis Pop — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Memphis Pop” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, Education, Shop, Portfolio. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Geometric shapes, playful patterns and colliding colours. Nothing is aligned too seriously.
Defining traits: geometric shapes, zigzags, confetti, pop colour, playful asymmetry.
Colour atmosphere: Vivid. Shape language: Sharp. Theme: light.
Imagery direction: Vector geometric shapes and patterns; photos only in circle or triangle crops.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Bowlby One (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Work Sans (500), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 17px, ratio 1.414 → h1 68px (fluid, using clamp()), h2 48.1px, h3 34px, h4 24px, body 17px, small 12px. Bowlby One for 48–96px headlines, Work Sans 500 for text; individually coloured words.
Palette (HEX): Background #FFD9E7 · Surface #FFFFFF · Text #1B1B3A · Accent #E8294B · Accent 2 #00B8A9 · Muted text #52527A.
Contrast: text on background 12.9:1; text on surface 16.6:1; accent on background 3.4:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Pale pink ground, deep indigo, coral, teal, yellow and violet; each block gets at most two vivid colours.
Spacing: unit 8px (multiples); density: medium.
Shapes and borders: radius 0; border 3px solid #1B1B3A; shadow 8px 8px 0 #FFD23F.
Texture: Patterns: zigzag, dots, wavy lines; floating background shapes.
Core components: Shape sticker, Pattern block, Pill button, Zigzag divider, Confetti burst.
CSS tokens: --bg: #FFD9E7; --surface: #FFFFFF; --text: #1B1B3A; --accent: #E8294B; --accent-2: #00B8A9; --muted: #52527A.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A giant headline framed by a circle, a triangle and a zigzag; sections are blocks with different patterns, slightly rotated.
Navigation: Coloured pill links in a row; hover rotates the pill; a stack of large pills on phones.
Grid: Free composition on a 6-column skeleton; shapes breaking out of frame.
Arrangement: Scattered.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: 220ms rotations and bounce; background shapes float slowly; confetti on successful actions.
Signature interactions: A shape generator: add circles/triangles/zigzags and drag them around; rotating pills; confetti.
Motion tokens: default duration 220ms, easing cubic-bezier(.3,1.5,.5,1).
States: hover: shape rotates 8°; active: confetti burst; focus: double outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: free shapes around the headline. Tablet: half the shapes. Phone: stacked pattern blocks, shapes become edge decoration.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Perfect alignment of everything, dull pastels, patterns under long text, more than three patterns in one block.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A shape generator: add circles/triangles/zigzags and drag them around; rotating pills; confetti. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
