# Skeuomorphic Hardware — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Skeuomorphic Hardware” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Browser game, SaaS, Portfolio, Education. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Buttons, knobs, LEDs and faders like a real device. The interface invites touch and experimentation.
Defining traits: knobs, faders, LEDs, brushed metal, bevels, VU meter.
Colour atmosphere: Dark. Shape language: Rounded. Theme: dark.
Imagery direction: Controls drawn in CSS/SVG, metal textures; no product photography.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Big Shoulders Display (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — DM Mono (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scale: base 15px, ratio 1.25 → h1 36.6px (fluid, using clamp()), h2 29.3px, h3 23.4px, h4 18.8px, body 15px, small 12px. Uppercase Big Shoulders Display 700 for panel labels, DM Mono 14px for values; engraved-look text.
Palette (HEX): Background #2B2B2E · Surface #3A3A3F · Text #EDEDED · Accent #FF5A1F · Accent 2 #3DDC84 · Muted text #A8A8B0.
Contrast: text on background 12.1:1; text on surface 9.7:1; accent on background 4.5:1.
Metallic charcoal, orange for active accents, green for signals; light-grey text.
Spacing: unit 8px (multiples); density: dense.
Shapes and borders: radius 12px; border 1px solid #1A1A1D; shadow inset 0 1px 0 rgba(255,255,255,.12), 0 6px 14px rgba(0,0,0,.5).
Texture: Brushed metal (repeating-linear-gradient), screws, grooves; glowing LEDs.
Core components: Knob, Fader, LED, VU meter, Toggle switch.
CSS tokens: --bg: #2B2B2E; --surface: #3A3A3F; --text: #EDEDED; --accent: #FF5A1F; --accent-2: #3DDC84; --muted: #A8A8B0.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A mixer panel: four faders, two large knobs, a VU screen and a row of LED buttons beneath a device nameplate.
Navigation: A channel selector with LED buttons; one module per screen with arrows on phones.
Grid: Device panel on 12 columns, 120–240px modules, fader rows.
Arrangement: Grid.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Faders and knobs with 160ms inertia, a VU with realistic ballistics, LEDs that flicker briefly.
Signature interactions: Knobs rotated by drag; draggable faders; LED buttons; a live VU screen; optional Web Audio sound, off by default.
Motion tokens: default duration 160ms, easing cubic-bezier(.3,0,.2,1).
States: active: button sinks 2px; its LED lights; focus: orange outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: 12-column panel. Tablet: two rows of modules. Phone: one module per screen, 56px controls, swipe between modules.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Heavy photographic metal textures, controls without keyboard access, autoplay sound, small engraved text without contrast.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Knobs rotated by drag; draggable faders; LED buttons; a live VU screen; optional Web Audio sound, off by default. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
