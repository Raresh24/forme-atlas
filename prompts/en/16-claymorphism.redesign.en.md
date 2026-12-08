# Claymorphism — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Claymorphism” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Education, Landing page, Shop, SaaS, Browser game. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Inflated, plasticine-like forms with inner light and soft shadows. The interface looks ready to be poked by a finger.
Defining traits: inflated shapes, inner shadow, pastel, large radius, squishy buttons.
Colour atmosphere: Pastel. Shape language: Rounded. Theme: light.
Imagery direction: 3D clay objects (spheres, hearts, clouds) with inner lighting; no harsh photography.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Fredoka (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Nunito (500), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 17px, ratio 1.25 → h1 41.5px (fluid, using clamp()), h2 33.2px, h3 26.6px, h4 21.3px, body 17px, small 13.6px. Fredoka 600 at 36–64px, Nunito 500 at 17px; rounded letterforms, no aggressive uppercase.
Palette (HEX): Background #FDE7E1 · Surface #FFF3EE · Text #3A2A35 · Accent #FF7A59 · Accent 2 #7A8CFF · Muted text #7B6470.
Contrast: text on background 11.3:1; text on surface 12.4:1; accent on background 2.2:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Pastel peach, warm coral, lilac blue, mint green; dark plum-brown text for contrast.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 32px; border none; shadow 12px 12px 24px rgba(160,90,80,.28), -8px -8px 18px rgba(255,255,255,.85), inset -6px -6px 12px rgba(160,90,80,.18), inset 6px 6px 12px rgba(255,255,255,.9).
Texture: Three shadows: ambient, top-left light and two inner ones for volume.
Core components: Puffy button, Clay card, Squish toggle, Blob icon, Slider.
CSS tokens: --bg: #FDE7E1; --surface: #FFF3EE; --text: #3A2A35; --accent: #FF7A59; --accent-2: #7A8CFF; --muted: #7B6470.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A hero with a giant puffy button and three clay cards beneath; “blob” icons float gently around.
Navigation: A bar of puffy pills; the active item “sinks”; bottom tab bar with blob icons on phones.
Grid: Puffy cards on 2–3 columns, 24px gaps.
Arrangement: Grid.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: 220ms elastic squash; objects floating over 4–6s; a gentle wobble on load.
Signature interactions: Squishable buttons; a slider that inflates an object; a pill toggle; cards that flip on tap.
Motion tokens: default duration 220ms, easing cubic-bezier(.3,1.6,.5,1).
States: hover: inflates 2%; active: squashes (scale .94, deeper inner shadows)
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: three cards in a row. Tablet: two columns. Phone: one column, reduced shadows (two layers), 56px buttons.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Sharp corners, pure black, hard shadows, small text on inflated surfaces, more than three ground colours.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Squishable buttons; a slider that inflates an object; a pill toggle; cards that flip on tap. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
