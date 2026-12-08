# Scrollytelling — refine

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. The project already uses the “Scrollytelling” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Blog, Education, Portfolio, Landing page. Audit and refine it: typography, consistency, spacing, hierarchy, states, motion, responsive behaviour and performance. Keep the identity and base structure and reuse suitable components; do not rewrite what works.

## B. Visual direction
Scrolling is the direction: scenes pinned to the screen that transform as you read. A story with a beginning and an end.
Defining traits: pinned scenes, scroll progress, chapters, narrative transitions, sticky.
Colour atmosphere: Dark. Shape language: Sharp. Theme: dark.
Imagery direction: Vector diagrams and maps that transform between steps; full-bleed photographs in key chapters.
The direction already exists: strengthen it through consistency and finesse, not through new decorative elements.

## C. Design system
Typography: headings — Newsreader (600), fallback Georgia, "Times New Roman", serif; body — Public Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 18px, ratio 1.333 → h1 56.8px (fluid, using clamp()), h2 42.6px, h3 32px, h4 24px, body 18px, small 13.5px. Newsreader 600 for chapter headings at 40–64px, Public Sans 18px for text; large numerals for statistics.
Palette (HEX): Background #0F1115 · Surface #1A1D24 · Text #F1EEE6 · Accent #FFB347 · Accent 2 #6FD3C5 · Muted text #A6A39A.
Contrast: text on background 16.3:1; text on surface 14.5:1; accent on background 10.6:1.
Charcoal ground, cream text, amber for focus and aqua for secondary contrast.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 4px; border 1px solid rgba(241,238,230,.12); shadow none.
Texture: Background that shifts per chapter; fine grain; progress as a thin line.
Core components: Sticky scene, Chapter marker, Progress line, Step card, Scene transition.
CSS tokens: --bg: #0F1115; --surface: #1A1D24; --text: #F1EEE6; --accent: #FFB347; --accent-2: #6FD3C5; --muted: #A6A39A.
Compare the current values with the tokens below, report deviations and fix them; merge near-identical values into one token.

## D. Layout and visual architecture
Composition: A sticky scene on the right half (a diagram that transforms) and text steps on the left; a chapter marker on the edge.
Navigation: A chapter marker on the edge with progress; direct jump to a chapter; a “skip the story” button; a top progress bar on phones.
Grid: A sticky 100vh scene plus a scrolling 420px text column.
Arrangement: Vertical stack.
Do not move the base structure (The essential pages inferred from the requirements). Adjust visual order, alignment, vertical rhythm and density; remove sections that repeat the same solution.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Animation tied to scroll progress, 500ms between steps; no effect under prefers-reduced-motion.
Signature interactions: A scene that changes per step; jumpable chapters; a draggable time cursor; a “read without animation” variant.
Motion tokens: default duration 500ms, easing cubic-bezier(.4,0,.2,1).
States: active: the current step lights up and the scene updates; focus: chapters are selectable
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Inventory existing interactions, complete missing states (focus, active, disabled, error) and unify durations and easings; remove motion that serves no purpose.

## F. Responsive behaviour
Device behaviour: Desktop: scene and text in two halves. Tablet: 50vh sticky scene on top. Phone: small sticky scene on top, text below, steps at 70vh.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Fix problematic breakpoints without changing the overall structure.

## G. Negative rules
Style-specific: Scroll traps, animation that hides text, steps with no static alternative, scenes longer than 200vh.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not change the visual identity, routes or data structure.

## H. Implementation and verification
Begin with a list of issues ordered by severity, then apply small, verifiable changes; do not change architecture, routes or logic. Accessibility: at least 4.5:1 contrast, visible focus, 44px targets, prefers-reduced-motion. Performance: measure before and after (image size, layout shift, JavaScript). Verification: repeat browser tests at 360, 375, 768, 1280 and 1920 px and report what improved, what remains and what you chose not to touch.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A scene that changes per step; jumpable chapters; a draggable time cursor; a “read without animation” variant. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
