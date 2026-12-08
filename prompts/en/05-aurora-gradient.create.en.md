# Aurora Gradient — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Aurora Gradient” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, SaaS, Portfolio, Education. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Diffuse fields of colour drifting slowly behind airy content. The mood is calm, optimistic and clear.
Defining traits: mesh gradient, wide blur, light ground, slow motion, centred.
Colour atmosphere: Pastel. Shape language: Rounded. Theme: light.
Imagery direction: Generated gradients, no photography; optional product mockups on white surfaces with a violet shadow.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Outfit (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Manrope (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.333 → h1 50.5px (fluid, using clamp()), h2 37.9px, h3 28.4px, h4 21.3px, body 16px, small 12px. Semi-bold Outfit at 56–80px with tight tracking; Manrope 17px body; dark text on a light ground.
Palette (HEX): Background #FBF9FF · Surface #FFFFFF · Text #1B1537 · Accent #6D4AFF · Accent 2 #FF4FA8 · Muted text #5E5A7A.
Contrast: text on background 16.6:1; text on surface 17.4:1; accent on background 4.9:1.
Lavender-tinted white, deep indigo text, violet–pink–mint fields at 55–70% opacity, 80–120px blur.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 20px; border 1px solid rgba(27,21,55,.10); shadow 0 10px 40px rgba(109,74,255,.14).
Texture: Fine noise (4% opacity) over the gradient to avoid banding.
Core components: Aurora hero, Mood chips, Soft card, Gradient button, Pill badge.
CSS tokens: --bg: #FBF9FF; --surface: #FFFFFF; --text: #1B1537; --accent: #6D4AFF; --accent-2: #FF4FA8; --muted: #5E5A7A.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A centred headline above three aurora fields (violet, pink, mint); beneath it a row of mood chips that recolour the backdrop.
Navigation: A small pill bar centred on top, 70% white with blur; collapses to logo plus menu button on phones.
Grid: 720px centred column, 1120px wide bands for cards.
Arrangement: Centred.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Fields drift over 18–30s on transform; 500ms palette transition; slow pointer reaction.
Signature interactions: “Mood” chips (calm, energy, night) that recolour the aurora; pointer attracts a colour field; gradient button that flows.
Motion tokens: default duration 500ms, easing cubic-bezier(.4,0,.2,1).
States: hover: button gradient shifts; focus: 3px violet ring
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: centred hero plus three cards. Tablet: two-column cards. Phone: one column, fields reduced to two for performance.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Saturated gradients behind text, more than four colours, fast animation, visible banding without noise.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: “Mood” chips (calm, energy, night) that recolour the aurora; pointer attracts a colour field; gradient button that flows. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
