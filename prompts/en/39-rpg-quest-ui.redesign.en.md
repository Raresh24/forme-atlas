# RPG Quest UI — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “RPG Quest UI” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Browser game, Education, Dashboard, Portfolio. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
A quest log, inventory and stat bars in a parchment-and-wood setting. Work becomes an adventure.
Defining traits: quest log, inventory, stat bars, parchment, ornaments, progression.
Colour atmosphere: Earthy. Shape language: Sharp. Theme: dark.
Imagery direction: Original object icons (sword, potion, key), an illustrated map; no existing IP.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — MedievalSharp (400), fallback Georgia, "Times New Roman", serif; body — Alegreya Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 17px, ratio 1.25 → h1 41.5px (fluid, using clamp()), h2 33.2px, h3 26.6px, h4 21.3px, body 17px, small 13.6px. MedievalSharp at 28–56px for titles, Alegreya Sans 18px for text; capitals for stat labels.
Palette (HEX): Background #2A1F14 · Surface #3B2D1E · Text #F3E3C3 · Accent #E0A526 · Accent 2 #6BBF59 · Muted text #C2AD87.
Contrast: text on background 12.7:1; text on surface 10.5:1; accent on background 7.3:1.
Dark wood, warm parchment, gold accent, green for health, brick red for danger.
Spacing: unit 8px (multiples); density: dense.
Shapes and borders: radius 6px; border 3px double #C2AD87; shadow 0 6px 0 #140E08.
Texture: Fibrous parchment, burnt edges, a riveted wooden frame, corner ornaments.
Core components: Quest card, Inventory slot, Stat bar, Tooltip, Dialogue box.
CSS tokens: --bg: #2A1F14; --surface: #3B2D1E; --text: #F3E3C3; --accent: #E0A526; --accent-2: #6BBF59; --muted: #C2AD87.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: Three panels: a quest log with checkable steps, a central map with markers and a 4×3 inventory with stat bars beneath.
Navigation: Journal tabs and a “tavern” menu; the I, Q, M keys open inventory, quests, map; bottom tabs on phones.
Grid: Three panels: quest log (left), scene/map (centre), inventory (right).
Arrangement: Grid.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: 220ms slot lift, stat bars filling over 600ms, typewriter dialogue text.
Signature interactions: A working inventory: equip items that change stats; checkable quests with rewards; detail tooltips.
Motion tokens: default duration 220ms, easing cubic-bezier(.3,1.2,.5,1).
States: hover: slot glows gold and a tooltip appears; active: item equips; focus: gold outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: three panels. Tablet: two panels plus a tab for the third. Phone: one panel per screen with a bottom tab bar.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Characters or symbols from existing games, heavy textures under text, neon colour, fantasy type illegible at body size.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A working inventory: equip items that change stats; checkable quests with rewards; detail tooltips. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
