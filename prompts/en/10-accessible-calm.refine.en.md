# Accessible Calm — refine

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. The project already uses the “Accessible Calm” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Education, SaaS, Blog, Shop, Landing page. Audit and refine it: typography, consistency, spacing, hierarchy, states, motion, responsive behaviour and performance. Keep the identity and base structure and reuse suitable components; do not rewrite what works.

## B. Visual direction
High contrast, large targets, clear text and minimal motion. Calm comes from predictability, not decoration.
Defining traits: AAA contrast, large targets, single column, clear errors, reduced motion.
Colour atmosphere: Pastel. Shape language: Rounded. Theme: light / dark.
Imagery direction: Simple illustrations with alt text; photography with a clear subject; no text baked into images.
The direction already exists: strengthen it through consistency and finesse, not through new decorative elements.

## C. Design system
Typography: headings — Atkinson Hyperlegible (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Atkinson Hyperlegible (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 18px, ratio 1.2 → h1 37.3px (fluid, using clamp()), h2 31.1px, h3 25.9px, h4 21.6px, body 18px, small 15px. Atkinson Hyperlegible 18px body (line-height 1.6), 700 headings at 32–44px; no long uppercase or italic paragraphs.
Palette (HEX): Background #F2E8D5 · Surface #FFFCF5 · Text #1F2933 · Accent #0B6E4F · Accent 2 #1D4E89 · Muted text #52606D.
Dark mode: Background #14181C · Surface #1D2329 · Text #EDEFF2 · Accent #5BD6A5 · Accent 2 #8DB8F0 · Muted text #A9B4BF.
Contrast: text on background 12.1:1; text on surface 14.4:1; accent on background 5.1:1.
Warm ground, deep blue-grey text (13:1 contrast), forest green for actions, blue for links; errors use text, not only red.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 12px; border 2px solid #1F2933; shadow none.
Texture: No textures; flat surfaces with visible borders.
Core components: Field with hint, Inline error, Large button, Text-size control, Skip link.
CSS tokens: --bg: #F2E8D5; --surface: #FFFCF5; --text: #1F2933; --accent: #0B6E4F; --accent-2: #1D4E89; --muted: #52606D.
Compare the current values with the tokens below, report deviations and fix them; merge near-identical values into one token.

## D. Layout and visual architecture
Composition: One column: heading, short explanation, then a form with labels above fields and a help line attached below each field.
Navigation: A “Skip to content” link, a simple bar with three labelled destinations; breadcrumbs where needed.
Grid: Single 680px column with 24–32px vertical spacing.
Arrangement: Vertical stack.
Do not move the base structure (The essential pages inferred from the requirements). Adjust visual order, alignment, vertical rhythm and density; remove sections that repeat the same solution.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Only 150ms colour and outline transitions; essential animations stop under prefers-reduced-motion.
Signature interactions: Form validation with clear messages and focus moved to the first error; a text-size control; light/dark mode.
Motion tokens: default duration 150ms, easing ease-out.
States: focus: 3px ring with 2px offset; error: icon + text + border; hover: colour change only
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Inventory existing interactions, complete missing states (focus, active, disabled, error) and unify durations and easings; remove motion that serves no purpose.

## F. Responsive behaviour
Device behaviour: Desktop: centred 680px column with side help. Tablet: the same column. Phone: 16px margins, full-width buttons, 18px text kept.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Fix problematic breakpoints without changing the overall structure.

## G. Negative rules
Style-specific: Targets under 44px, colour as the only cue, placeholders instead of labels, autoplay, short timeouts.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not change the visual identity, routes or data structure.

## H. Implementation and verification
Begin with a list of issues ordered by severity, then apply small, verifiable changes; do not change architecture, routes or logic. Accessibility: at least 4.5:1 contrast, visible focus, 44px targets, prefers-reduced-motion. Performance: measure before and after (image size, layout shift, JavaScript). Verification: repeat browser tests at 360, 375, 768, 1280 and 1920 px and report what improved, what remains and what you chose not to touch.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Form validation with clear messages and focus moved to the first error; a text-size control; light/dark mode. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
