# Swiss Grid — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Swiss Grid” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Blog, Landing page, Education, SaaS. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
A visible grid, strict hierarchy and a single accent colour. Order itself becomes the main decoration.
Defining traits: visible grid, big numerals, flush-left, one accent, active whitespace.
Colour atmosphere: Mono / neutral. Shape language: Sharp. Theme: light / dark.
Imagery direction: Black-and-white or duotone photography, always snapped to the grid, no rounding, no shadows.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Archivo (800), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Inter (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.5 → h1 81px (fluid, using clamp()), h2 54px, h3 36px, h4 24px, body 16px, small 10.7px. Grotesque in three steps (96/24/16px), huge numerals for indexing, no italics; negative tracking on headings.
Palette (HEX): Background #F4F4F0 · Surface #FFFFFF · Text #0A0A0A · Accent #E4002B · Accent 2 #0A0A0A · Muted text #5A5A55.
Dark mode: Background #0B0B0B · Surface #151515 · Text #F4F4F0 · Accent #FF3B52 · Accent 2 #F4F4F0 · Muted text #A5A5A0.
Contrast: text on background 18:1; text on surface 19.8:1; accent on background 4.4:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Warm white, black, one signal red used at most three times per screen.
Spacing: unit 8px (multiples); density: dense.
Shapes and borders: radius 0; border 1px solid #0A0A0A; shadow none.
Texture: No textures; 1px rules that expose the grid.
Core components: Index list, Ruled table, Numeral heading, Underline link, Grid toggle.
CSS tokens: --bg: #F4F4F0; --surface: #FFFFFF; --text: #0A0A0A; --accent: #E4002B; --accent-2: #0A0A0A; --muted: #5A5A55.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: Content on six columns over a visible 12-column grid; headings span 8, text spans 4, all flush-left on one baseline.
Navigation: Fixed numbered index on the left; on phones a numbered list on top with 56px rows.
Grid: 12 visible columns, 16px gutters, 8px baseline.
Arrangement: Grid.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Almost static: 200ms transitions on colour and position, no parallax.
Signature interactions: A button that shows/hides the grid; column sorting for the list; rows that expand with an accent rule.
Motion tokens: default duration 200ms, easing cubic-bezier(.2,0,0,1).
States: hover: the row rule turns accent; focus: 2px outline; active: numeral takes the accent
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: 12 columns. Tablet: 8 columns, index on top. Phone: 4 columns, numerals stay but shrink to 64px.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Shadows, rounding, decorative icons, more than one accent, centred long paragraphs.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A button that shows/hides the grid; column sorting for the list; rows that expand with an accent rule. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
