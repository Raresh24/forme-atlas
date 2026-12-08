# Immersive 3D — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Immersive 3D” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Shop, Browser game, Landing page. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Objects and scenes with real perspective, rotated by mouse or finger. Users explore instead of scrolling.
Defining traits: perspective, drag rotation, 3D objects, lighting, exploration.
Colour atmosphere: Vivid. Shape language: Sharp. Theme: dark.
Imagery direction: Objects built from CSS 3D or WebGL with gradient texturing; no flat PNGs pretending to be 3D.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Syne (800), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — DM Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.333 → h1 50.5px (fluid, using clamp()), h2 37.9px, h3 28.4px, h4 21.3px, body 16px, small 12px. ExtraBold Syne for 48–88px headings, DM Sans for labels; text stays flat, in front of the stage.
Palette (HEX): Background #14161B · Surface #1E2128 · Text #F2F0EA · Accent #FF6B2C · Accent 2 #4DD0E1 · Muted text #A4A8B3.
Contrast: text on background 15.9:1; text on surface 14.1:1; accent on background 6.4:1.
Graphite ground, orange accent on lit faces and teal on shaded faces; never pure black, to keep depth.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 6px; border 1px solid rgba(242,240,234,.16); shadow 0 40px 80px rgba(0,0,0,.5).
Texture: Face lighting (135° gradients) and contact shadows under objects.
Core components: Stage, Cube, Angle slider, Perspective control, Hotspot.
CSS tokens: --bg: #14161B; --surface: #1E2128; --text: #F2F0EA; --accent: #FF6B2C; --accent-2: #4DD0E1; --muted: #A4A8B3.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A large 3D object at centre on a dark stage, hotspot labels attached to its edges and angle controls in a right-hand column.
Navigation: Minimal top bar; “chapters” are hotspots on the object; on phones large arrows and page dots.
Grid: Central 560px stage with 1200px perspective; controls on the edges.
Arrangement: Layered.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: 600ms inertial rotation, slow auto-rotate that stops on interaction; transform and opacity only.
Signature interactions: Drag/touch rotation; X/Y angle and perspective sliders; hotspots that open details; camera reset button.
Motion tokens: default duration 600ms, easing cubic-bezier(.2,.9,.2,1).
States: hover: object tilts toward the pointer; drag: direct rotation; release: 600ms inertia
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: stage plus control column. Tablet: controls move beneath the stage. Phone: full-width stage, touch rotation and sliders beneath.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Objects with no text alternative, endless auto-rotate, full-screen scenes without keyboard control, 3D-rotated text.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Drag/touch rotation; X/Y angle and perspective sliders; hotspots that open details; camera reset button. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
