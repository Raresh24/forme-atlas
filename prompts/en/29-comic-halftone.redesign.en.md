# Comic Halftone — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Comic Halftone” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Education, Landing page, Blog, Browser game, Portfolio. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Comic panels, halftone dots, onomatopoeia and speech bubbles. The story is read frame by frame.
Defining traits: panels, halftone dots, speech bubbles, onomatopoeia, black outlines.
Colour atmosphere: Vivid. Shape language: Sharp. Theme: light.
Imagery direction: Thick-outline vector illustrations, photographs converted to halftone; speed effects.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Bangers (400), fallback Impact, "Arial Black", system-ui, sans-serif; body — Comic Neue (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 18px, ratio 1.333 → h1 56.8px (fluid, using clamp()), h2 42.6px, h3 32px, h4 24px, body 18px, small 13.5px. Bangers for titles and onomatopoeia at 40–96px, Comic Neue 700 for bubbles at 17px; capitals in bubbles.
Palette (HEX): Background #FFF3C4 · Surface #FFFFFF · Text #14141E · Accent #E71D36 · Accent 2 #2EC4B6 · Muted text #4A4A5E.
Contrast: text on background 16.4:1; text on surface 18.3:1; accent on background 4.1:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Paper yellow, red, teal, blue and ink black; halftone dots in primary colours.
Spacing: unit 8px (multiples); density: dense.
Shapes and borders: radius 0; border 4px solid #14141E; shadow 6px 6px 0 #14141E.
Texture: Halftone dots (6px radial-gradient), speed lines, thick ink borders.
Core components: Panel, Speech bubble, Burst, Caption box, Halftone fill.
CSS tokens: --bg: #FFF3C4; --surface: #FFFFFF; --text: #14141E; --accent: #E71D36; --accent-2: #2EC4B6; --muted: #4A4A5E.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A page of five or six panels of different sizes, an explosive title, a bubble with text and a final call-to-action panel.
Navigation: Navigation by pages and panels: corner arrows, page numbering; panels stacked on phones.
Grid: Comic page: a 3×3 panel grid with panels spanning 1–2 cells.
Arrangement: Grid.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Panels entering with a small zoom (180ms); onomatopoeia popping in with a bounce; no continuous motion.
Signature interactions: A speech-bubble editor: type the line and pick a style (speech, thought, shout); panels flipped on click; a POW effect on action.
Motion tokens: default duration 180ms, easing cubic-bezier(.3,1.5,.5,1).
States: hover: panel tilts 1°; active: a “POW!” burst appears; focus: yellow outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: 3×3 panel grid. Tablet: two columns. Phone: panels stacked, bubbles still partly overlapping.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Fine gradients, soft shadows, elegant fonts, perfectly aligned panels, halftone behind long text.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A speech-bubble editor: type the line and pick a style (speech, thought, shout); panels flipped on click; a POW effect on action. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
