# Dopamine Playful — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Dopamine Playful” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Education, Browser game, Shop, Landing page. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Bright colour, round shapes, rewards and mascots. Every small action produces a small smile.
Defining traits: bright colour, roundness, rewards, streaks, mascot, confetti.
Colour atmosphere: Vivid. Shape language: Rounded. Theme: light.
Imagery direction: An original mascot from simple shapes, chunky icons, dotted backgrounds; no realistic photography.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Lilita One (400), fallback Impact, "Arial Black", system-ui, sans-serif; body — Baloo 2 (500), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 18px, ratio 1.25 → h1 43.9px (fluid, using clamp()), h2 35.2px, h3 28.1px, h4 22.5px, body 18px, small 14.4px. Lilita One for headings and buttons at 28–64px, Baloo 2 500 for text at 18px; round letterforms, no hairlines.
Palette (HEX): Background #FFEE9E · Surface #FFFFFF · Text #2B1B4D · Accent #FF3D8B · Accent 2 #2D9CFF · Muted text #5B4C80.
Contrast: text on background 13.2:1; text on surface 15.4:1; accent on background 2.9:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Butter-yellow ground, hot pink, sky blue, yellow and green; deep indigo text for contrast.
Spacing: unit 8px (multiples); density: medium.
Shapes and borders: radius 24px; border 3px solid #2B1B4D; shadow 0 6px 0 #2B1B4D.
Texture: Cream ground with coloured dots; simple mascot shapes.
Core components: Chunky button, Lesson card, Streak flame, Progress bar, Confetti.
CSS tokens: --bg: #FFEE9E; --surface: #FFFFFF; --text: #2B1B4D; --accent: #FF3D8B; --accent-2: #2D9CFF; --muted: #5B4C80.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A lesson: a mascot in the corner, a big question, four answer buttons, a progress bar above and a streak counter.
Navigation: A bottom tab bar with large icons and labels; a side rail on desktop; progress always visible.
Grid: Lesson cards on 2–3 columns, a wide progress bar, a mascot pinned to a corner.
Arrangement: Grid.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: 260ms elastic hops, confetti on success, an animated streak flame; all can be switched off.
Signature interactions: A daily quiz with instant feedback, confetti and a streak; the mascot reacts; progress climbing.
Motion tokens: default duration 260ms, easing cubic-bezier(.3,1.7,.5,1).
States: hover: button hops 3px; active: shadow vanishes (pressed); correct answer: confetti
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: rail plus a 720px lesson. Tablet: centred lesson. Phone: full-screen lesson, bottom tab bar, 64px buttons.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Rewards that pressure or manipulate, colour without contrast, thin text, copied mascots, guilt-tripping on error.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A daily quiz with instant feedback, confetti and a streak; the mascot reacts; progress climbing. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
