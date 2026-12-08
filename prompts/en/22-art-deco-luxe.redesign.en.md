# Art Deco Luxe — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Art Deco Luxe” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, Shop, Portfolio, Blog. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Symmetry, gold on night green and geometric fan ornaments. Elegance that promises a long evening.
Defining traits: symmetry, gold, fans, parallel lines, tall capitals, ornate frames.
Colour atmosphere: Metallic / luxe. Shape language: Sharp. Theme: dark.
Imagery direction: Golden geometric illustrations (fans, sun, stairs), photographs in corner-cut frames.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Cinzel (700), fallback Georgia, "Times New Roman", serif; body — Josefin Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 17px, ratio 1.333 → h1 53.7px (fluid, using clamp()), h2 40.3px, h3 30.2px, h4 22.7px, body 17px, small 12.8px. Cinzel 700 at 36–64px with wide tracking, Josefin Sans 17px for text; tall capitals for labels.
Palette (HEX): Background #101820 · Surface #1A2A33 · Text #F3E9D2 · Accent #C9A24B · Accent 2 #2E8B7A · Muted text #B3A98F.
Contrast: text on background 14.8:1; text on surface 12.2:1; accent on background 7.5:1.
Night green, antique gold, warm cream and a jade green for secondary actions.
Spacing: unit 8px (multiples); density: medium.
Shapes and borders: radius 0; border 1px solid #C9A24B; shadow 0 0 0 4px #101820, 0 0 0 5px #C9A24B.
Texture: Parallel gold rules, SVG corner fans, flat night-green ground.
Core components: Framed card, Fan ornament, Gold rule, Stepper, Engraved button.
CSS tokens: --bg: #101820; --surface: #1A2A33; --text: #F3E9D2; --accent: #C9A24B; --accent-2: #2E8B7A; --muted: #B3A98F.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A centred title beneath a gold fan, a three-step reservation in a corner-cut frame and symmetrical decorative panels at the edges.
Navigation: A centred bar with links separated by gold diamonds; a menu with parallel gold rules on phones.
Grid: Axial symmetry: 760px central column, decorative side panels.
Arrangement: Centred.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Rules extending symmetrically (400ms), gold glinting slowly; no abrupt movement.
Signature interactions: A three-step reservation stepper; frames that draw themselves on hover; a fan-shaped card gallery.
Motion tokens: default duration 400ms, easing cubic-bezier(.4,0,.2,1).
States: hover: gold brightens and the double rule extends; active: 100ms gold fill
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: decorative side panels. Tablet: panels hidden, fan above the title. Phone: full-width frame, vertical stepper.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Asymmetry, pastels, flat shiny gold on small text, ornaments over content, more than one metallic colour.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A three-step reservation stepper; frames that draw themselves on hover; a fan-shaped card gallery. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
