# Kinetic Typography — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Kinetic Typography” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Landing page, Blog. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Words are the interface: letters stretch, ripple and react to the pointer. Imagery plays second fiddle.
Defining traits: variable fonts, giant text, pointer reaction, marquee, typographic motion.
Colour atmosphere: Neon. Shape language: Sharp. Theme: dark.
Imagery direction: Almost no imagery; when present, monochrome cut-outs masked by letterforms.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Bricolage Grotesque (800), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — DM Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 18px, ratio 1.5 → h1 91.1px (fluid, using clamp()), h2 60.8px, h3 40.5px, h4 27px, body 18px, small 12px. Variable font with a weight axis (200–800); headings at 12–20vw, body 18px; tracking adjusted dynamically on hover.
Palette (HEX): Background #0E0E10 · Surface #17171A · Text #F5F2EA · Accent #D7FF3A · Accent 2 #FF4D8D · Muted text #A3A3A8.
Contrast: text on background 17.2:1; text on surface 16:1; accent on background 16.8:1.
Near-black ground, cream text, acid lime for the active word and a pink for errors or rare accents.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 999px; border 1px solid #F5F2EA; shadow none.
Texture: No textures; font size and weight are the texture.
Core components: Hero word, Marquee, Weight slider, Text scrambler, Pill CTA.
CSS tokens: --bg: #0E0E10; --surface: #17171A; --text: #F5F2EA; --accent: #D7FF3A; --accent-2: #FF4D8D; --muted: #A3A3A8.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A 20vw word dominates the first screen; secondary text sits on a single line beneath it and a marquee slices the page into sections.
Navigation: Oversized text links that change weight on hover; on phones a vertical list of words.
Grid: Free grid, headlines take full width, 8 columns for text.
Arrangement: Vertical stack.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Motion on transform and font-variation-settings, 420ms long ease-out; 30s marquee loop.
Signature interactions: The word tracks the pointer (weight and slant); a “type your word” field with motion presets; scramble on hover.
Motion tokens: default duration 420ms, easing cubic-bezier(.16,1,.3,1).
States: hover: font weight rises to 800 and letters part; focus: lime outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: 20vw word. Tablet: 16vw. Phone: 18vw over two lines, pointer effect replaced by touch and a slider.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Animating long paragraphs, moving letters under 14px, low contrast, more than two simultaneous effects.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: The word tracks the pointer (weight and slant); a “type your word” field with motion presets; scramble on hover. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
