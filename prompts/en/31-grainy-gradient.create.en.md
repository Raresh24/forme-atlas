# Grainy Gradient — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Grainy Gradient” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Landing page, Blog, Shop. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Warm gradients with film grain and an elegant serif. Digital, yet with the feel of a photograph on paper.
Defining traits: grain, warm gradients, serif, air, centred, photographic.
Colour atmosphere: Pastel. Shape language: Rounded. Theme: light.
Imagery direction: Generated gradients with grain; warm-light photographs with film grain applied.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Instrument Serif (400), fallback Georgia, "Times New Roman", serif; body — Instrument Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 17px, ratio 1.414 → h1 68px (fluid, using clamp()), h2 48.1px, h3 34px, h4 24px, body 17px, small 12px. Instrument Serif 400 at 64–120px (italic for key words), Instrument Sans 17px for text.
Palette (HEX): Background #FBF3EA · Surface #FFFFFF · Text #2A1A14 · Accent #E8553D · Accent 2 #7A5CFA · Muted text #6F5C52.
Contrast: text on background 15.2:1; text on surface 16.7:1; accent on background 3.3:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Peach, coral, violet and cream; dark brown text; each card has its own radial gradient.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 24px; border none; shadow 0 20px 50px rgba(232,85,61,.18).
Texture: SVG feTurbulence noise at 10–14% overlay over radial gradients.
Core components: Grain hero, Gradient card, Serif quote, Pill button, Marquee strip.
CSS tokens: --bg: #FBF3EA; --surface: #FFFFFF; --text: #2A1A14; --accent: #E8553D; --accent-2: #7A5CFA; --muted: #6F5C52.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A large serif title at centre over a warm radial gradient with grain, a row of three gradient cards and a quote in a wide panel.
Navigation: A minimal bar with a serif logo and three links; becomes a pill on scroll; a large-type menu on phones.
Grid: Centred composition, 960px wide panels, generous vertical space.
Arrangement: Centred.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Gradients drifting slowly (20–30s), 420ms reveals; grain is static to avoid fatigue.
Signature interactions: A gradient generator: pick colours and grain amount, copy the CSS; cards whose gradient follows the pointer.
Motion tokens: default duration 420ms, easing cubic-bezier(.3,.7,.2,1).
States: hover: the gradient shifts while grain stays fixed; focus: dark 2px outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: hero plus three cards. Tablet: two-column cards. Phone: one column, 8% grain for performance, 56px title.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Grain over small text, cold neon gradients, hard shadows, more than three colours in a gradient, geometric fonts.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A gradient generator: pick colours and grain amount, copy the CSS; cards whose gradient follows the pointer. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
