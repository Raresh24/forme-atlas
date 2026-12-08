# Spotlight Cursor — refine

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. The project already uses the “Spotlight Cursor” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Landing page, Browser game. Audit and refine it: typography, consistency, spacing, hierarchy, states, motion, responsive behaviour and performance. Keep the identity and base structure and reuse suitable components; do not rewrite what works.

## B. Visual direction
Everything sits in the dark until the pointer lights it. Discovery becomes the main mechanic.
Defining traits: flashlight, mask, pointer, hidden content, darkness, discovery.
Colour atmosphere: Dark. Shape language: Sharp. Theme: dark.
Imagery direction: Hidden vector icons and shapes; photographs revealed through a mask.
The direction already exists: strengthen it through consistency and finesse, not through new decorative elements.

## C. Design system
Typography: headings — Familjen Grotesk (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Inter (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 17px, ratio 1.333 → h1 53.7px (fluid, using clamp()), h2 40.3px, h3 30.2px, h4 22.7px, body 17px, small 12.8px. Familjen Grotesk 600 at 44–96px, Inter 17px; essential text is always legible, not only inside the beam.
Palette (HEX): Background #07070A · Surface #111116 · Text #F2F2F5 · Accent #FFD166 · Accent 2 #EF476F · Muted text #9A9AA8.
Contrast: text on background 18:1; text on surface 16.8:1; accent on background 14:1.
Blue-black, cool white, warm yellow for light and pink for hidden targets.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 6px; border 1px solid rgba(242,242,245,.12); shadow none.
Texture: radial-gradient mask following the pointer; content at 8% opacity in the dark.
Core components: Spotlight, Hidden card, Radius slider, Reveal grid, Hint chip.
CSS tokens: --bg: #07070A; --surface: #111116; --text: #F2F2F5; --accent: #FFD166; --accent-2: #EF476F; --muted: #9A9AA8.
Compare the current values with the tokens below, report deviations and fix them; merge near-identical values into one token.

## D. Layout and visual architecture
Composition: A visible title on top, a grid of nine cards with hidden content that appears inside the flashlight radius and a radius slider below.
Navigation: An always-visible, discreet menu; a “show all” button to stop the effect; the beam follows the finger on phones.
Grid: Full-width stage with six to nine hidden objects; main text always visible.
Arrangement: Centred.
Do not move the base structure (The essential pages inferred from the requirements). Adjust visual order, alignment, vertical rhythm and density; remove sections that repeat the same solution.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Pointer following with 120ms easing; no motion when disabled or under reduced motion.
Signature interactions: A flashlight following pointer or finger; a radius slider; a “show all” toggle; hidden targets to find.
Motion tokens: default duration 120ms, easing cubic-bezier(.2,.8,.2,1).
States: hover: the zone around the pointer lights; keyboard focus: the element lights fully
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Inventory existing interactions, complete missing states (focus, active, disabled, error) and unify durations and easings; remove motion that serves no purpose.

## F. Responsive behaviour
Device behaviour: Desktop: pointer flashlight. Tablet: on touch. Phone: a 120px-radius beam following the finger plus a “show all” button.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Fix problematic breakpoints without changing the overall structure.

## G. Negative rules
Style-specific: Essential information hidden, unusable without a mouse, a beam that is too narrow, long text in the dark.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not change the visual identity, routes or data structure.

## H. Implementation and verification
Begin with a list of issues ordered by severity, then apply small, verifiable changes; do not change architecture, routes or logic. Accessibility: at least 4.5:1 contrast, visible focus, 44px targets, prefers-reduced-motion. Performance: measure before and after (image size, layout shift, JavaScript). Verification: repeat browser tests at 360, 375, 768, 1280 and 1920 px and report what improved, what remains and what you chose not to touch.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A flashlight following pointer or finger; a radius slider; a “show all” toggle; hidden targets to find. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
