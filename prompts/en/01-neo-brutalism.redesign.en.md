# Neo-Brutalism — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Neo-Brutalism” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Landing page, Shop, Education, Blog. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Thick borders, hard blur-free shadows and flat, almost stubborn colour. The interface feels like stickers pasted onto paper.
Defining traits: thick borders, offset shadows, flat colour, heavy type, asymmetry, stickers.
Colour atmosphere: Vivid. Shape language: Sharp. Theme: light.
Imagery direction: Flat illustrations, black-outlined cut-outs, screenshots in bordered frames; no soft photography or gradients.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Space Grotesk (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Space Mono (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scale: base 17px, ratio 1.333 → h1 53.7px (fluid, using clamp()), h2 40.3px, h3 30.2px, h4 22.7px, body 17px, small 12.8px. Heavy grotesque (700) for 56–96px headings, monospace for labels and body; short uppercase for buttons.
Palette (HEX): Background #FFF4E0 · Surface #FFFFFF · Text #111111 · Accent #FF5C39 · Accent 2 #3D5AFE · Muted text #6B6455.
Contrast: text on background 17.3:1; text on surface 18.9:1; accent on background 2.8:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Cream ground, pure black text, one orange-red and one electric-blue accent; every card carries exactly one flat fill.
Spacing: unit 8px (multiples); density: medium.
Shapes and borders: radius 0; border 3px solid #111111; shadow 6px 6px 0 #111111.
Texture: No textures; flat paper, optional faint dot grid.
Core components: Sticker button, Offset card, Tab bar, Accordion, Marquee.
CSS tokens: --bg: #FFF4E0; --surface: #FFFFFF; --text: #111111; --accent: #FF5C39; --accent-2: #3D5AFE; --muted: #6B6455.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: First screen is an asymmetric band: oversized headline left, a sticker rotated 4° right, a marquee clipped at the bottom edge.
Navigation: Top bar with thick borders and pill links with offset shadow; on phones a full-screen menu with oversized buttons.
Grid: 12 columns, 24px gutters, blocks deliberately breaking the grid.
Arrangement: Split.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Short springy moves (140ms, slight overshoot); continuous marquee that pauses on hover.
Signature interactions: Sticker buttons that press flat; a price toggle with a sliding block; accordions whose border thickens when open.
Motion tokens: default duration 140ms, easing cubic-bezier(.3,1.4,.5,1).
States: hover: shadow shortens and element shifts 2px; active: element presses flat (shadow 0)
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: two asymmetric columns. Tablet: headline moves above, sticker stays overlapping. Phone: one column, shadows reduced to 4px, single-row marquee.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Gradients, blur, soft shadows, large radii, pastel colours, hairline icons.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Sticker buttons that press flat; a price toggle with a sliding block; accordions whose border thickens when open. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
