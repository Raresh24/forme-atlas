# Synthwave Grid — refine

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. The project already uses the “Synthwave Grid” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, Portfolio, Browser game. Audit and refine it: typography, consistency, spacing, hierarchy, states, motion, responsive behaviour and performance. Keep the identity and base structure and reuse suitable components; do not rewrite what works.

## B. Visual direction
A perspective sunset, a neon grid and night purple. The 1980s aesthetic reimagined for the web.
Defining traits: perspective grid, sun, pink-cyan neon, purple, chrome type, forward motion.
Colour atmosphere: Neon. Shape language: Sharp. Theme: dark.
Imagery direction: Vector scenes: sun, line mountains, palm silhouettes; no realistic photography.
The direction already exists: strengthen it through consistency and finesse, not through new decorative elements.

## C. Design system
Typography: headings — Orbitron (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Exo 2 (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.333 → h1 50.5px (fluid, using clamp()), h2 37.9px, h3 28.4px, h4 21.3px, body 16px, small 12px. Spaced Orbitron 700 for headings, Exo 2 17px for text; the main title in a pink-to-yellow gradient.
Palette (HEX): Background #1A0B3B · Surface #2A1459 · Text #F6EEFF · Accent #FF2E97 · Accent 2 #00E5FF · Muted text #B9A3E8.
Contrast: text on background 16.1:1; text on surface 13.8:1; accent on background 5.3:1.
Night purple, neon pink, cyan, golden yellow for the sun; text stays lavender-white.
Spacing: unit 8px (multiples); density: medium.
Shapes and borders: radius 4px; border 2px solid #FF2E97; shadow 0 0 18px rgba(255,46,151,.6).
Texture: Perspective grid, scanlines, reflective ground.
Core components: Sun, Perspective grid, Neon title, Glow button, Speed slider.
CSS tokens: --bg: #1A0B3B; --surface: #2A1459; --text: #F6EEFF; --accent: #FF2E97; --accent-2: #00E5FF; --muted: #B9A3E8.
Compare the current values with the tokens below, report deviations and fix them; merge near-identical values into one token.

## D. Layout and visual architecture
Composition: A striped sun behind a horizon, the grid running toward the viewer, a chrome headline and a content panel floating above.
Navigation: Glowing links in a translucent top bar; a full-screen menu with the sun behind on phones.
Grid: Centred scene with the horizon at 55%; content in a central panel.
Arrangement: Centred.
Do not move the base structure (The essential pages inferred from the requirements). Adjust visual order, alignment, vertical rhythm and density; remove sections that repeat the same solution.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: The grid moves toward the viewer continuously (adjustable speed); the sun pulses; no abrupt moves.
Signature interactions: A grid speed slider; a dusk/night toggle; a title that flickers on hover; a mock audio-track panel.
Motion tokens: default duration 300ms, easing cubic-bezier(.4,0,.2,1).
States: hover: neon outline grows; active: 100ms pink flash; focus: cyan outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Inventory existing interactions, complete missing states (focus, active, disabled, error) and unify durations and easings; remove motion that serves no purpose.

## F. Responsive behaviour
Device behaviour: Desktop: full scene. Tablet: taller scene. Phone: smaller sun, fewer grid lines, full-width panel.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Fix problematic breakpoints without changing the overall structure.

## G. Negative rules
Style-specific: White ground, warm pastels, long text on neon, more than two neon colours per element.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not change the visual identity, routes or data structure.

## H. Implementation and verification
Begin with a list of issues ordered by severity, then apply small, verifiable changes; do not change architecture, routes or logic. Accessibility: at least 4.5:1 contrast, visible focus, 44px targets, prefers-reduced-motion. Performance: measure before and after (image size, layout shift, JavaScript). Verification: repeat browser tests at 360, 375, 768, 1280 and 1920 px and report what improved, what remains and what you chose not to touch.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A grid speed slider; a dusk/night toggle; a title that flickers on hover; a mock audio-track panel. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
