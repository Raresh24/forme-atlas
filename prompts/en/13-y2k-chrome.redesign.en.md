# Y2K Chrome — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Y2K Chrome” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, Portfolio, Shop, Browser game. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Early-millennium optimism: glossy chrome, bubbles, sparkles and glass buttons. The future as imagined in 2001.
Defining traits: chrome, glossy gradients, bubbles, sparkles, glossy buttons, electric colour.
Colour atmosphere: Vivid. Shape language: Rounded. Theme: light.
Imagery direction: Orbs, bubbles and sparkles from gradients; metal textures; photos inside rounded windows.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Michroma (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Exo 2 (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.333 → h1 50.5px (fluid, using clamp()), h2 37.9px, h3 28.4px, h4 21.3px, body 16px, small 12px. Wide Michroma headings at 28–56px, Exo 2 for text; chrome effect only on large headings.
Palette (HEX): Background #E9F0FF · Surface #F8FBFF · Text #101B3D · Accent #2F5BFF · Accent 2 #FF4FD8 · Muted text #55608A.
Contrast: text on background 14.7:1; text on surface 16.2:1; accent on background 4.5:1.
Sky blue-white, electric blue and magenta pink, silver for metal; deep navy text.
Spacing: unit 8px (multiples); density: medium.
Shapes and borders: radius 999px; border 1px solid rgba(16,27,61,.35); shadow inset 0 2px 0 rgba(255,255,255,.9), 0 8px 18px rgba(47,91,255,.35).
Texture: Metallic 180° gradients, white gloss on the top half of buttons, SVG sparkles.
Core components: Gel button, Chrome title bar, Bubble, Orb, Sparkle cursor.
CSS tokens: --bg: #E9F0FF; --surface: #F8FBFF; --text: #101B3D; --accent: #2F5BFF; --accent-2: #FF4FD8; --muted: #55608A.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A chrome headline at centre, a glossy orb behind, rounded windows with blue title bars and a row of gel buttons below.
Navigation: A floating “start” bar with gel buttons; a menu with sub-windows; a row of orb buttons at the bottom on phones.
Grid: Free composition over a bubble ground, floating rounded windows.
Arrangement: Layered.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: 260ms elastic bounce, slowly rising bubbles, sparkles that light up under the pointer.
Signature interactions: Pressable gel buttons; a sparkle trail after the pointer; windows that can be closed; a “theme” generator.
Motion tokens: default duration 260ms, easing cubic-bezier(.3,1.6,.5,1).
States: hover: gloss slides down and the button brightens; active: pressed gel (inset)
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: floating windows. Tablet: two windows. Phone: one window per screen, orb buttons at the bottom, fewer bubbles.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Matte flat colour, small text on glossy gradient, more than two large windows, neutral fonts for headings.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Pressable gel buttons; a sparkle trail after the pointer; windows that can be closed; a “theme” generator. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
