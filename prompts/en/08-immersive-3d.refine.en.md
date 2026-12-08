# Immersive 3D — refine

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. The project already uses the “Immersive 3D” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Shop, Browser game, Landing page. Audit and refine it: typography, consistency, spacing, hierarchy, states, motion, responsive behaviour and performance. Keep the identity and base structure and reuse suitable components; do not rewrite what works.

## B. Visual direction
Objects and scenes with real perspective, rotated by mouse or finger. Users explore instead of scrolling.
Defining traits: perspective, drag rotation, 3D objects, lighting, exploration.
Colour atmosphere: Vivid. Shape language: Sharp. Theme: dark.
Imagery direction: Objects built from CSS 3D or WebGL with gradient texturing; no flat PNGs pretending to be 3D.
The direction already exists: strengthen it through consistency and finesse, not through new decorative elements.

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
Compare the current values with the tokens below, report deviations and fix them; merge near-identical values into one token.

## D. Layout and visual architecture
Composition: A large 3D object at centre on a dark stage, hotspot labels attached to its edges and angle controls in a right-hand column.
Navigation: Minimal top bar; “chapters” are hotspots on the object; on phones large arrows and page dots.
Grid: Central 560px stage with 1200px perspective; controls on the edges.
Arrangement: Layered.
Do not move the base structure (The essential pages inferred from the requirements). Adjust visual order, alignment, vertical rhythm and density; remove sections that repeat the same solution.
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
Inventory existing interactions, complete missing states (focus, active, disabled, error) and unify durations and easings; remove motion that serves no purpose.

## F. Responsive behaviour
Device behaviour: Desktop: stage plus control column. Tablet: controls move beneath the stage. Phone: full-width stage, touch rotation and sliders beneath.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Fix problematic breakpoints without changing the overall structure.

## G. Negative rules
Style-specific: Objects with no text alternative, endless auto-rotate, full-screen scenes without keyboard control, 3D-rotated text.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not change the visual identity, routes or data structure.

## H. Implementation and verification
Begin with a list of issues ordered by severity, then apply small, verifiable changes; do not change architecture, routes or logic. Accessibility: at least 4.5:1 contrast, visible focus, 44px targets, prefers-reduced-motion. Performance: measure before and after (image size, layout shift, JavaScript). Verification: repeat browser tests at 360, 375, 768, 1280 and 1920 px and report what improved, what remains and what you chose not to touch.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Drag/touch rotation; X/Y angle and perspective sliders; hotspots that open details; camera reset button. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
