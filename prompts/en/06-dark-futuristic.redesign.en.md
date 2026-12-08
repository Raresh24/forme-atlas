# Dark Futuristic — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Dark Futuristic” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Dashboard, Browser game, SaaS, Landing page. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
A command-centre interface: angular panels, telemetry and neon signals on deep black. It feels like mission control.
Defining traits: HUD, clipped corners, telemetry, monospace, neon, scanning.
Colour atmosphere: Neon. Shape language: Sharp. Theme: dark.
Imagery direction: Vector graphics: radars, grids, heat maps; no photography, only diagrams and signals.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Chakra Petch (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — JetBrains Mono (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scale: base 15px, ratio 1.25 → h1 36.6px (fluid, using clamp()), h2 29.3px, h3 23.4px, h4 18.8px, body 15px, small 12px. Chakra Petch in uppercase for technical headings, 13–15px JetBrains Mono for values; tabular figures everywhere.
Palette (HEX): Background #04070A · Surface #0B1318 · Text #D6FFF5 · Accent #00F0B5 · Accent 2 #FF3B6B · Muted text #7FA6A0.
Contrast: text on background 18.7:1; text on surface 17.4:1; accent on background 13.6:1.
Deep black, neon mint for normal state, red-pink for alerts; luminous green-white text.
Spacing: unit 6px (multiples); density: very dense.
Shapes and borders: radius 0; border 1px solid rgba(0,240,181,.45); shadow 0 0 24px rgba(0,240,181,.18).
Texture: 3% scanlines and dotted grid; corners clipped with clip-path.
Core components: HUD panel, Radar, Readout, Console input, Status LED.
CSS tokens: --bg: #04070A; --surface: #0B1318; --text: #D6FFF5; --accent: #00F0B5; --accent-2: #FF3B6B; --muted: #7FA6A0.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A large radar at the centre framed by four telemetry panels and a command console below; every panel has bracketed corners.
Navigation: A status bar on top with clock and codes; primary navigation is a vertical icon rail with short labels; becomes a bottom tab bar on phones.
Grid: Modular panels on 12 columns, 12px gutters, corner-bracketed frames.
Arrangement: Grid.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Stepped motion and 1.2s pulses; radar sweep in 4s; no fluid easing, for a technical-screen feel.
Signature interactions: A radar with selectable targets; a console with real commands (scan, ping, lock); layer toggles; live-updating readouts.
Motion tokens: default duration 180ms, easing steps(6, end).
States: hover: frame lights up and a reticle appears; active: 80ms flash
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: radar plus four panels. Tablet: radar on top, 2×2 panel grid. Phone: collapsible panels, full-width radar, bottom tab bar.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Rounded corners, pastels, warm photography, heavy glow on long text, continuous text animation.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A radar with selectable targets; a console with real commands (scan, ping, lock); layer toggles; live-updating readouts. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
