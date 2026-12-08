# Bento Grid — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Bento Grid” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, SaaS, Portfolio, Dashboard. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Content lives in boxes of different sizes, like a bento box. Each tile tells a small story and carries its own micro-interaction.
Defining traits: modular tiles, rounded cards, micro-interactions, medium density, hierarchy by size.
Colour atmosphere: Pastel. Shape language: Rounded. Theme: light / dark.
Imagery direction: Cropped mockups inside tiles, large icons, small charts; images follow the tile radius.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Plus Jakarta Sans (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Plus Jakarta Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.25 → h1 39.1px (fluid, using clamp()), h2 31.3px, h3 25px, h4 20px, body 16px, small 12.8px. Jakarta Sans 700 for figures and headings (28–56px), 400 at 15px for body; figures large, labels small and grey.
Palette (HEX): Background #F2F1ED · Surface #FFFFFF · Text #16161A · Accent #6C47FF · Accent 2 #FF8A3D · Muted text #6A6A72.
Dark mode: Background #0E0E11 · Surface #19191E · Text #F2F1ED · Accent #8F73FF · Accent 2 #FF9F5E · Muted text #A0A0AA.
Contrast: text on background 16:1; text on surface 18:1; accent on background 4.7:1.
Warm grey ground, white tiles, one violet and one orange each used for one or two filled tiles.
Spacing: unit 8px (multiples); density: dense.
Shapes and borders: radius 24px; border 1px solid rgba(22,22,26,.08); shadow 0 1px 2px rgba(22,22,26,.06), 0 12px 24px rgba(22,22,26,.06).
Texture: Flat surfaces, a subtle gradient only on the hero tile.
Core components: Hero tile, Stat tile, Toggle tile, Mini chart tile, Quote tile.
CSS tokens: --bg: #F2F1ED; --surface: #FFFFFF; --text: #16161A; --accent: #6C47FF; --accent-2: #FF8A3D; --muted: #6A6A72.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: An asymmetric tile grid: one 3×2 for the main message, two 1×1 for figures, a 2×1 for a chart and one for a toggle.
Navigation: A slim top bar; a “menu” tile in the grid can act as secondary navigation; tiles stack on phones.
Grid: 6-column grid × 140px rows, 14px gaps, tiles 1×1, 2×1, 2×2, 3×2.
Arrangement: Grid.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: 3px lift and growing shadows on hover (260ms); numbers count up on enter.
Signature interactions: Each tile has its own action: toggle, counter, hover mini-chart, quote rotator; a button rearranges the tile sizes.
Motion tokens: default duration 260ms, easing cubic-bezier(.3,.7,.2,1).
States: hover: tile lifts 3px; active: scales 1%; focus: 3px outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: 6 columns. Tablet: 4 columns, 3×2 tiles become 4×2. Phone: 2 columns, hero tile full width, the rest 1×1 or 2×1.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Same-size tiles, more than nine tiles per screen, long text in a small tile, accents on every tile.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Each tile has its own action: toggle, counter, hover mini-chart, quote rotator; a button rearranges the tile sizes. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
