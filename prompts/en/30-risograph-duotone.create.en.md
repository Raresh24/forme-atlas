# Risograph Duotone — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Risograph Duotone” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Blog, Education, Shop, Landing page. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Two inks overprinting on paper with misregistration and grain. The look of a hand-printed zine.
Defining traits: duotone, multiply overprint, misregistration, grain, paper.
Colour atmosphere: Vivid. Shape language: Sharp. Theme: light.
Imagery direction: Photographs converted to duotone with halftone and grain; two-ink illustrations.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Archivo Black (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Courier Prime (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scale: base 17px, ratio 1.414 → h1 68px (fluid, using clamp()), h2 48.1px, h3 34px, h4 24px, body 17px, small 12px. Archivo Black for 56–120px titles, Courier Prime 16px for text; titles sometimes overprinted in both inks.
Palette (HEX): Background #F4EEE2 · Surface #FBF7EE · Text #1F2A7A · Accent #FF48B0 · Accent 2 #0078BF · Muted text #5B5F8F.
Contrast: text on background 10.9:1; text on surface 11.8:1; accent on background 2.7:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Cream paper, ink blue and fluorescent pink; where they overlap a third violet appears.
Spacing: unit 8px (multiples); density: medium.
Shapes and borders: radius 0; border 2px solid #1F2A7A; shadow 3px 3px 0 #FF48B0.
Texture: mix-blend-mode: multiply on inks, SVG grain (feTurbulence) on paper, 2–3px offset between layers.
Core components: Ink block, Overprint photo, Stamp, Label tag, Registration marks.
CSS tokens: --bg: #F4EEE2; --surface: #FBF7EE; --text: #1F2A7A; --accent: #FF48B0; --accent-2: #0078BF; --muted: #5B5F8F.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A poster with two overlapping colour blocks, a duotone photograph, a huge title and registration marks in the corners.
Navigation: Round or rectangular paper labels as links; a one-column list of labels on phones.
Grid: Poster on six columns with overlapping colour blocks.
Arrangement: Editorial.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Layers sliding for 260ms into registration; no continuous animation.
Signature interactions: An ink-pair picker (blue/pink, green/orange); a misregistration slider; a photo that “reprints” on hover.
Motion tokens: default duration 260ms, easing cubic-bezier(.3,.7,.2,1).
States: hover: layers align more precisely (offset → 0); active: colour swaps to the other ink
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: poster in two halves. Tablet: stacked blocks. Phone: one column, offset reduced to 1px for legibility.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: More than two inks, smooth gradients, blur shadows, colour photography, long text under heavy misregistration.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: An ink-pair picker (blue/pink, green/orange); a misregistration slider; a photo that “reprints” on hover. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
