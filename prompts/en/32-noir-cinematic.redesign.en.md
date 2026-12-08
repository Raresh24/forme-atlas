# Noir Cinematic — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Noir Cinematic” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Landing page, Blog, Shop. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
A widescreen with black bars, dramatic light and subtitles. Every section is a scene with its own timing.
Defining traits: letterbox, dramatic contrast, subtitles, scenes, film strip, signal red.
Colour atmosphere: Dark. Shape language: Sharp. Theme: dark.
Imagery direction: Dramatic black-and-white photographs with a single light source; film strips as navigation.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Bebas Neue (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Courier Prime (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scale: base 17px, ratio 1.414 → h1 68px (fluid, using clamp()), h2 48.1px, h3 34px, h4 24px, body 17px, small 12px. Bebas Neue at 56–140px with wide tracking, Courier Prime 18px for subtitles and text.
Palette (HEX): Background #0A0A0B · Surface #141416 · Text #ECE7DD · Accent #C1121F · Accent 2 #8D99AE · Muted text #A09A8E.
Contrast: text on background 16.1:1; text on surface 14.9:1; accent on background 3.2:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Black, bone white, signal red for rare accents and steel grey for secondary text.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 0; border 1px solid rgba(236,231,221,.14); shadow 0 0 120px rgba(0,0,0,.8) inset.
Texture: Vignette, 6% film grain, 12vh black bars top and bottom.
Core components: Letterbox frame, Subtitle line, Scene index, Film strip, Timecode.
CSS tokens: --bg: #0A0A0B; --surface: #141416; --text: #ECE7DD; --accent: #C1121F; --accent-2: #8D99AE; --muted: #A09A8E.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A 21:9 frame with the title in the lower third like a subtitle, a timecode in the corner and a film strip of scenes beneath.
Navigation: A film strip of numbered scenes; arrows as a timeline; vertical scenes with a pinned timecode on phones.
Grid: Centred 21:9 frames; titles on the lower third (rule of thirds).
Arrangement: Split.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Slow 700ms transitions, fades through black, quick cuts on scene change; subtitles appearing line by line.
Signature interactions: A timeline scrubber that changes scene; toggleable subtitles; a thumbnail film strip; a “cinema” mode with wider bars.
Motion tokens: default duration 700ms, easing cubic-bezier(.4,0,.2,1).
States: hover: frame brightens; active: 120ms quick cut; focus: red outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: 21:9 frame plus strip. Tablet: 16:9 frame. Phone: 4:5 frame with thinner bars, horizontally scrolling scenes.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Vivid colour, rounded corners, shadowed cards, small grey text on black, more than one red accent per screen.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A timeline scrubber that changes scene; toggleable subtitles; a thumbnail film strip; a “cinema” mode with wider bars. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
