# Soft Neumorphism — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Soft Neumorphism” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Dashboard, SaaS, Landing page. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Elements that look moulded from the same surface: raised or pressed into it. Smart-home dials and round controls are its natural ground.
Defining traits: relief, double shadows, monochrome, pressed buttons, rotary control.
Colour atmosphere: Mono / neutral. Shape language: Rounded. Theme: light.
Imagery direction: Simple geometric icons; no photography; circular indicators and progress rings.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Urbanist (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Urbanist (500), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.25 → h1 39.1px (fluid, using clamp()), h2 31.3px, h3 25px, h4 20px, body 16px, small 12.8px. Urbanist 700 for large values (40–72px), 500 for labels; dark text to compensate for low surface contrast.
Palette (HEX): Background #E4E9F1 · Surface #E4E9F1 · Text #2D3748 · Accent #3B5BDB · Accent 2 #C2410C · Muted text #4C5B70.
Contrast: text on background 9.8:1; text on surface 9.8:1; accent on background 4.6:1.
Monochrome light blue-grey, one blue for active state; shadows: one dark, one white.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 20px; border 1px solid transparent; shadow 8px 8px 16px #C2C9D6, -8px -8px 16px #FFFFFF.
Texture: Same colour on ground and elements; relief only through double shadow; labels in dark text.
Core components: Raised button, Pressed toggle, Dial, Soft slider, Status ring.
CSS tokens: --bg: #E4E9F1; --surface: #E4E9F1; --text: #2D3748; --accent: #3B5BDB; --accent-2: #C2410C; --muted: #4C5B70.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A smart-home panel: a large central dial, pressed toggles beneath and two circular indicators at the sides.
Navigation: Raised/pressed pill tabs; panel-style navigation; bottom tab bar with round buttons on phones.
Grid: A control panel on 2–3 columns; a 220px central dial.
Arrangement: Grid.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: 200ms shadow transitions (raised to pressed); dial with light inertia.
Signature interactions: A rotary dial dragged by mouse or finger; pressable toggles; live temperature readout; a contrast check.
Motion tokens: default duration 200ms, easing ease-in-out.
States: active: shadow turns inner (pressed); focus: mandatory 2px blue outline for accessibility
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: 3-column panel. Tablet: 2 columns. Phone: dial on top at full width, toggles in a 2×2 grid with 56px targets.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Elements indistinguishable from ground without a label, state shown only through shadow, light grey text, more than one accent.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A rotary dial dragged by mouse or finger; pressable toggles; live temperature readout; a contrast check. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
