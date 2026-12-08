# Isometric World — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Isometric World” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, Education, Browser game, SaaS. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Blocks and scenes at 30°, like a model city. Information becomes a world you can build.
Defining traits: isometric projection, blocks, flat colour, long shadows, miniature scenes.
Colour atmosphere: Vivid. Shape language: Sharp. Theme: light.
Imagery direction: Scenes built from CSS/SVG; no photography; illustrations with consistent projection.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Rubik (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Rubik (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.25 → h1 39.1px (fluid, using clamp()), h2 31.3px, h3 25px, h4 20px, body 16px, small 12.8px. Rubik 700 at 32–56px, Rubik 400 at 16px; small labels attached to buildings with a pin.
Palette (HEX): Background #ECE6FF · Surface #FFFFFF · Text #14213D · Accent #FF6B6B · Accent 2 #4D96FF · Muted text #5E5A85.
Contrast: text on background 13.2:1; text on surface 16:1; accent on background 2.3:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Very light lavender ground, buildings in coral, blue, yellow and green; three shades per colour.
Spacing: unit 8px (multiples); density: medium.
Shapes and borders: radius 4px; border none; shadow 12px 14px 0 rgba(20,33,61,.12).
Texture: Three-tone faces (top, left, right) per colour; long shadows at 30°.
Core components: Iso tile, Building block, Tool palette, Label pin, Stat tower.
CSS tokens: --bg: #ECE6FF; --surface: #FFFFFF; --text: #14213D; --accent: #FF6B6B; --accent-2: #4D96FF; --muted: #5E5A85.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A 6×6 isometric city scene at centre, a building palette on the left and stats (towers) on the right.
Navigation: Navigation through “buildings” in the scene plus a redundant classic menu for accessibility; a smaller scene on phones.
Grid: Isometric scene (rotateX 60°, rotateZ 45°) with 64px cells; text outside the scene.
Arrangement: Layered.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Blocks rising (280ms, bounce), a city that “breathes” over 5s; no abrupt rotations.
Signature interactions: Build the city: pick a building from the palette and place it on the grid; stats update; delete and reset.
Motion tokens: default duration 280ms, easing cubic-bezier(.3,1.4,.5,1).
States: hover: block rises 8px; active: settles with bounce; focus: yellow outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: 6×6 scene plus side panels. Tablet: panels under the scene. Phone: 5×5 full-width scene, palette as a horizontal bar.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Mixed projection (perspective plus isometric), rotated text in the scene, blur shadows, more than four base colours.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Build the city: pick a building from the palette and place it on the grid; stats update; delete and reset. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
