# Wabi-Sabi Minimal — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Wabi-Sabi Minimal” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Blog, Shop, Landing page. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Deliberately empty space, warm imperfection and a slow rhythm. Calm comes from what is missing.
Defining traits: negative space, vertical text, warm earth tones, quiet asymmetry, slow rhythm.
Colour atmosphere: Earthy. Shape language: Organic. Theme: light / dark.
Imagery direction: One image per screen, natural photographs in soft light, imperfect objects; no collages.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Cormorant Garamond (500), fallback Georgia, "Times New Roman", serif; body — Karla (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 17px, ratio 1.333 → h1 53.7px (fluid, using clamp()), h2 40.3px, h3 30.2px, h4 22.7px, body 17px, small 12.8px. Cormorant Garamond 500 at 40–72px (sometimes vertical), Karla 16px for text; generous spacing, no heavy capitals.
Palette (HEX): Background #EFEBE4 · Surface #F7F4EE · Text #2B2824 · Accent #8C4A2F · Accent 2 #5B6B5A · Muted text #6E675E.
Dark mode: Background #1B1916 · Surface #24211D · Text #EDE8DF · Accent #D08A68 · Accent 2 #9DB09B · Muted text #B2AA9D.
Contrast: text on background 12.3:1; text on surface 13.4:1; accent on background 5.6:1.
Paper cream, warm charcoal, muted rust and sage green; a deep-brown night mode.
Spacing: unit 12px (multiples); density: very airy.
Shapes and borders: radius 2px; border 1px solid rgba(43,40,36,.18); shadow none.
Texture: Warm paper with faint grain; one imperfect ink line as divider.
Core components: Vertical title, Ink line, Quiet card, Slow reveal, Season switch.
CSS tokens: --bg: #EFEBE4; --surface: #F7F4EE; --text: #2B2824; --accent: #8C4A2F; --accent-2: #5B6B5A; --muted: #6E675E.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A vertical title on the right, one short paragraph bottom-left, one large photograph with generous air and a single ink line.
Navigation: Three small vertical links on the margin; they appear only when needed on scroll; a single word “Menu” on phones.
Grid: 10–15% side margins; content on 5 of 12 columns, plenty of air.
Arrangement: Quiet asymmetry.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Slow (900ms), rare reveals; no parallax; mood shifts with the season, not with effects.
Signature interactions: A season switch that slowly shifts the palette; text that surfaces slowly on scroll; an optional kettle sound off by default.
Motion tokens: default duration 900ms, easing cubic-bezier(.25,.1,.25,1).
States: hover: opacity rises slowly (900ms); focus: thick underline; active: no aggressive animation
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: wide margins, vertical title. Tablet: 8% margins. Phone: the title turns horizontal, one image per screen, 20px margins.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: More than one focal element per screen, saturated colour, shadowed cards, decorative icons, more than two typefaces.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A season switch that slowly shifts the palette; text that surfaces slowly on scroll; an optional kettle sound off by default. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
