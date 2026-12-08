# Organic Fluid — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Organic Fluid” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, Education, Portfolio, Blog. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Flowing forms: blobs, wavy edges and transitions that melt into each other. Nothing has a straight corner.
Defining traits: blobs, wavy edges, SVG morphing, aquatic colour, curved sections.
Colour atmosphere: Pastel. Shape language: Organic. Theme: light.
Imagery direction: Photos cropped into blobs; curved-line illustrations; no right-angle corners.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Fraunces (600), fallback Georgia, "Times New Roman", serif; body — DM Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 17px, ratio 1.333 → h1 53.7px (fluid, using clamp()), h2 40.3px, h3 30.2px, h4 22.7px, body 17px, small 12.8px. Soft-looking Fraunces 600 at 44–72px, 17px DM Sans text; short line lengths (60 characters).
Palette (HEX): Background #E8F6FA · Surface #FFFFFF · Text #0D2B3A · Accent #0891B2 · Accent 2 #FF7A59 · Muted text #4A6575.
Contrast: text on background 13.3:1; text on surface 14.7:1; accent on background 3.3:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Very light water blue, deep teal accent, coral for actions; deep navy text.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 60% 40% 55% 45% / 50% 60% 40% 50%; border none; shadow 0 20px 40px rgba(8,145,178,.18).
Texture: Gradient aquatic blobs, SVG wave dividers between sections.
Core components: Morph blob, Wave divider, Ripple button, Fluid card, Orbit chip.
CSS tokens: --bg: #E8F6FA; --surface: #FFFFFF; --text: #0D2B3A; --accent: #0891B2; --accent-2: #FF7A59; --muted: #4A6575.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A large animated blob behind the headline, sections divided by SVG waves and cards with organic outlines that overlap.
Navigation: A wavy pill menu; the active item is a “droplet” that slides; a menu that expands out of a blob on phones.
Grid: Fluid composition on 8 columns; images break the frame through shapes.
Arrangement: Vertical stack.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Slow 700ms morphing, propagating ripples, blobs drifting over 12–20s.
Signature interactions: A slider that reshapes the blob; click ripples; a navigation droplet; pages that melt into each other.
Motion tokens: default duration 700ms, easing cubic-bezier(.5,0,.2,1).
States: hover: shape morphs and a ripple appears; active: ripple from the touch point
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: large blob plus six-column text. Tablet: smaller blob. Phone: one column, lower waves and a 60vw blob.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Right-angle corners, dense tables, blobs under long text, fast animation, more than two large shapes per screen.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A slider that reshapes the blob; click ripples; a navigation droplet; pages that melt into each other. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
