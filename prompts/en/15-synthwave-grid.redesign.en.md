# Synthwave Grid — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Synthwave Grid” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, Portfolio, Browser game. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
A perspective sunset, a neon grid and night purple. The 1980s aesthetic reimagined for the web.
Defining traits: perspective grid, sun, pink-cyan neon, purple, chrome type, forward motion.
Colour atmosphere: Neon. Shape language: Sharp. Theme: dark.
Imagery direction: Vector scenes: sun, line mountains, palm silhouettes; no realistic photography.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Orbitron (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Exo 2 (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.333 → h1 50.5px (fluid, using clamp()), h2 37.9px, h3 28.4px, h4 21.3px, body 16px, small 12px. Spaced Orbitron 700 for headings, Exo 2 17px for text; the main title in a pink-to-yellow gradient.
Palette (HEX): Background #1A0B3B · Surface #2A1459 · Text #F6EEFF · Accent #FF2E97 · Accent 2 #00E5FF · Muted text #B9A3E8.
Contrast: text on background 16.1:1; text on surface 13.8:1; accent on background 5.3:1.
Night purple, neon pink, cyan, golden yellow for the sun; text stays lavender-white.
Spacing: unit 8px (multiples); density: medium.
Shapes and borders: radius 4px; border 2px solid #FF2E97; shadow 0 0 18px rgba(255,46,151,.6).
Texture: Perspective grid, scanlines, reflective ground.
Core components: Sun, Perspective grid, Neon title, Glow button, Speed slider.
CSS tokens: --bg: #1A0B3B; --surface: #2A1459; --text: #F6EEFF; --accent: #FF2E97; --accent-2: #00E5FF; --muted: #B9A3E8.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A striped sun behind a horizon, the grid running toward the viewer, a chrome headline and a content panel floating above.
Navigation: Glowing links in a translucent top bar; a full-screen menu with the sun behind on phones.
Grid: Centred scene with the horizon at 55%; content in a central panel.
Arrangement: Centred.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: The grid moves toward the viewer continuously (adjustable speed); the sun pulses; no abrupt moves.
Signature interactions: A grid speed slider; a dusk/night toggle; a title that flickers on hover; a mock audio-track panel.
Motion tokens: default duration 300ms, easing cubic-bezier(.4,0,.2,1).
States: hover: neon outline grows; active: 100ms pink flash; focus: cyan outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: full scene. Tablet: taller scene. Phone: smaller sun, fewer grid lines, full-width panel.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: White ground, warm pastels, long text on neon, more than two neon colours per element.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A grid speed slider; a dusk/night toggle; a title that flickers on hover; a mock audio-track panel. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
