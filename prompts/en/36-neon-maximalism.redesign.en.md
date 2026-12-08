# Neon Maximalism — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Neon Maximalism” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, Portfolio, Shop. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
More is more: layers, neon, flickering text and overlapping marquees. A club at night, in the browser.
Defining traits: neon, layers, glitch, marquee, overlaps, maximum contrast.
Colour atmosphere: Neon. Shape language: Sharp. Theme: dark.
Imagery direction: Geometric shapes, vector stickers, neon-duotone photographs; no delicate imagery.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Monoton (400), fallback Impact, "Arial Black", system-ui, sans-serif; body — Rajdhani (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 18px, ratio 1.5 → h1 91.1px (fluid, using clamp()), h2 60.8px, h3 40.5px, h4 27px, body 18px, small 12px. Monoton only for short 48–120px titles, Rajdhani 700 at 18px for text; multiple sizes inside one title.
Palette (HEX): Background #0A0A0A · Surface #151515 · Text #FFFFFF · Accent #C6FF00 · Accent 2 #FF2D95 · Muted text #B0B0B0.
Contrast: text on background 19.8:1; text on surface 18.3:1; accent on background 16.7:1.
Black, acid lime, magenta; cyan and violet as secondary layers; pure white for reading text.
Spacing: unit 8px (multiples); density: very dense.
Shapes and borders: radius 0; border 2px solid #C6FF00; shadow 0 0 12px #C6FF00, 0 0 36px rgba(198,255,0,.5).
Texture: Triple-layer text glow (text-shadow), scanlines, grain.
Core components: Neon sign, Marquee, Glitch title, Sticker burst, Flicker button.
CSS tokens: --bg: #0A0A0A; --surface: #151515; --text: #FFFFFF; --accent: #C6FF00; --accent-2: #FF2D95; --muted: #B0B0B0.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A giant neon sign at centre, three overlapping diagonal marquees and sticker bursts breaking out of the screen edge.
Navigation: Large links as lit neon signs; a full-screen menu with marquee; a large sticker button on phones.
Grid: Overlapping layered composition; marquees at −4°.
Arrangement: Layered.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Stepped flicker, 12s continuous marquee, 180ms glitch; all disabled under prefers-reduced-motion.
Signature interactions: A neon-sign builder: type the text, pick the colour and flicker intensity; stickers that burst on click.
Motion tokens: default duration 180ms, easing steps(3, end).
States: hover: 180ms flicker and colour invert; focus: double neon outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: all layers. Tablet: two marquees. Phone: one marquee, neon sign at 90% width, fewer stickers.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Long text on layers, motion with no off switch, more than three effects on one word, low contrast on reading text.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A neon-sign builder: type the text, pick the colour and flicker intensity; stickers that burst on click. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
