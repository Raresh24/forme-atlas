# Aurora Gradient — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Aurora Gradient” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, SaaS, Portfolio, Education. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Diffuse fields of colour drifting slowly behind airy content. The mood is calm, optimistic and clear.
Defining traits: mesh gradient, wide blur, light ground, slow motion, centred.
Colour atmosphere: Pastel. Shape language: Rounded. Theme: light.
Imagery direction: Generated gradients, no photography; optional product mockups on white surfaces with a violet shadow.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Outfit (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Manrope (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.333 → h1 50.5px (fluid, using clamp()), h2 37.9px, h3 28.4px, h4 21.3px, body 16px, small 12px. Semi-bold Outfit at 56–80px with tight tracking; Manrope 17px body; dark text on a light ground.
Palette (HEX): Background #FBF9FF · Surface #FFFFFF · Text #1B1537 · Accent #6D4AFF · Accent 2 #FF4FA8 · Muted text #5E5A7A.
Contrast: text on background 16.6:1; text on surface 17.4:1; accent on background 4.9:1.
Lavender-tinted white, deep indigo text, violet–pink–mint fields at 55–70% opacity, 80–120px blur.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 20px; border 1px solid rgba(27,21,55,.10); shadow 0 10px 40px rgba(109,74,255,.14).
Texture: Fine noise (4% opacity) over the gradient to avoid banding.
Core components: Aurora hero, Mood chips, Soft card, Gradient button, Pill badge.
CSS tokens: --bg: #FBF9FF; --surface: #FFFFFF; --text: #1B1537; --accent: #6D4AFF; --accent-2: #FF4FA8; --muted: #5E5A7A.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A centred headline above three aurora fields (violet, pink, mint); beneath it a row of mood chips that recolour the backdrop.
Navigation: A small pill bar centred on top, 70% white with blur; collapses to logo plus menu button on phones.
Grid: 720px centred column, 1120px wide bands for cards.
Arrangement: Centred.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Fields drift over 18–30s on transform; 500ms palette transition; slow pointer reaction.
Signature interactions: “Mood” chips (calm, energy, night) that recolour the aurora; pointer attracts a colour field; gradient button that flows.
Motion tokens: default duration 500ms, easing cubic-bezier(.4,0,.2,1).
States: hover: button gradient shifts; focus: 3px violet ring
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: centred hero plus three cards. Tablet: two-column cards. Phone: one column, fields reduced to two for performance.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Saturated gradients behind text, more than four colours, fast animation, visible banding without noise.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: “Mood” chips (calm, energy, night) that recolour the aurora; pointer attracts a colour field; gradient button that flows. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
