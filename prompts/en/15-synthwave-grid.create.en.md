# Synthwave Grid — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Synthwave Grid” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, Portfolio, Browser game. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
A perspective sunset, a neon grid and night purple. The 1980s aesthetic reimagined for the web.
Defining traits: perspective grid, sun, pink-cyan neon, purple, chrome type, forward motion.
Colour atmosphere: Neon. Shape language: Sharp. Theme: dark.
Imagery direction: Vector scenes: sun, line mountains, palm silhouettes; no realistic photography.
The direction must be visible on the first screen without explanation.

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
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A striped sun behind a horizon, the grid running toward the viewer, a chrome headline and a content panel floating above.
Navigation: Glowing links in a translucent top bar; a full-screen menu with the sun behind on phones.
Grid: Centred scene with the horizon at 55%; content in a central panel.
Arrangement: Centred.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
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
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: full scene. Tablet: taller scene. Phone: smaller sun, fewer grid lines, full-width panel.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: White ground, warm pastels, long text on neon, more than two neon colours per element.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A grid speed slider; a dusk/night toggle; a title that flickers on hover; a mock audio-track panel. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
