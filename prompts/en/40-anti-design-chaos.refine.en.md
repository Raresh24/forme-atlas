# Anti-Design Chaos — refine

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. The project already uses the “Anti-Design Chaos” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Blog, Landing page. Audit and refine it: typography, consistency, spacing, hierarchy, states, motion, responsive behaviour and performance. Keep the identity and base structure and reuse suitable components; do not rewrite what works.

## B. Visual direction
Rules broken on purpose: overlaps, rotations, colour clashes and inverted hierarchies. Controlled chaos, not an accident.
Defining traits: overlaps, rotations, colour clash, raw type, inverted hierarchy.
Colour atmosphere: Vivid. Shape language: Sharp. Theme: light.
Imagery direction: Raw photographs, screenshots, scans; overlaid with mix-blend-mode; no retouching.
The direction already exists: strengthen it through consistency and finesse, not through new decorative elements.

## C. Design system
Typography: headings — Anton (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Courier Prime (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scale: base 18px, ratio 1.618 → h1 123.4px (fluid, using clamp()), h2 76.2px, h3 47.1px, h4 29.1px, body 18px, small 11.1px. Anton at 80–220px, Courier Prime 18px; extreme sizes side by side, deliberate cropping on headings only.
Palette (HEX): Background #F0F0F0 · Surface #FFFFFF · Text #000000 · Accent #0000FF · Accent 2 #FF00FF · Muted text #555555.
Contrast: text on background 18.4:1; text on surface 21:1; accent on background 7.5:1.
Light grey, pure black, link blue and magenta with yellow flecks; contrast stays high.
Spacing: unit 4px (multiples); density: medium.
Shapes and borders: radius 0; border 2px solid #000000; shadow none.
Texture: No rule: overlaps with mix-blend-mode, cropped text, thick black lines.
Core components: Overlap block, Rotated label, Raw button, Cropped heading, Chaos slider.
CSS tokens: --bg: #F0F0F0; --surface: #FFFFFF; --text: #000000; --accent: #0000FF; --accent-2: #FF00FF; --muted: #555555.
Compare the current values with the tokens below, report deviations and fix them; merge near-identical values into one token.

## D. Layout and visual architecture
Composition: A title cropped by the screen edge, a block rotated −7° over it, a giant button in a corner and diagonal text; DOM order stays linear.
Navigation: Raw underlined-text navigation, placed unexpectedly but always findable; a plain list of links on phones.
Grid: Deliberately broken grid; DOM order stays logical for keyboard and screen readers.
Arrangement: Controlled chaos.
Do not move the base structure (The essential pages inferred from the requirements). Adjust visual order, alignment, vertical rhythm and density; remove sections that repeat the same solution.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Stepped changes at 100ms, no easing; elements jump abruptly on hover.
Signature interactions: A “chaos level” slider that mixes rotations and overlaps; draggable elements; an “order” button that restores a normal layout.
Motion tokens: default duration 100ms, easing steps(2, end).
States: hover: abrupt colour and rotation change; focus: thick black outline, always visible
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Inventory existing interactions, complete missing states (focus, active, disabled, error) and unify durations and easings; remove motion that serves no purpose.

## F. Responsive behaviour
Device behaviour: Desktop: full overlaps. Tablet: half the rotations. Phone: near-linear layout with a single rotated element per screen.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Fix problematic breakpoints without changing the overall structure.

## G. Negative rules
Style-specific: Hiding essential content, unpredictable tab order, long rotated text, no button to restore order.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not change the visual identity, routes or data structure.

## H. Implementation and verification
Begin with a list of issues ordered by severity, then apply small, verifiable changes; do not change architecture, routes or logic. Accessibility: at least 4.5:1 contrast, visible focus, 44px targets, prefers-reduced-motion. Performance: measure before and after (image size, layout shift, JavaScript). Verification: repeat browser tests at 360, 375, 768, 1280 and 1920 px and report what improved, what remains and what you chose not to touch.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A “chaos level” slider that mixes rotations and overlaps; draggable elements; an “order” button that restores a normal layout. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
