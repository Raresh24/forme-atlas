# Organic Fluid — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Organic Fluid” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, Education, Portfolio, Blog. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Flowing forms: blobs, wavy edges and transitions that melt into each other. Nothing has a straight corner.
Defining traits: blobs, wavy edges, SVG morphing, aquatic colour, curved sections.
Colour atmosphere: Pastel. Shape language: Organic. Theme: light.
Imagery direction: Photos cropped into blobs; curved-line illustrations; no right-angle corners.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Fraunces (600), fallback Georgia, "Times New Roman", serif; body — DM Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 17px, ratio 1.333 → h1 53.7px (fluid, using clamp()), h2 40.3px, h3 30.2px, h4 22.7px, body 17px, small 12.8px. Soft-looking Fraunces 600 at 44–72px, 17px DM Sans text; short line lengths (60 characters).
Palette (HEX): Background #E8F6FA · Surface #FFFFFF · Text #0D2B3A · Accent #0891B2 · Accent 2 #FF7A59 · Muted text #4A6575.
Contrast: text on background 13.3:1; text on surface 14.7:1; accent on background 3.3:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Very light water blue, deep teal accent, coral for actions; deep navy text.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 60% 40% 55% 45% / 50% 60% 40% 50%; border none; shadow 0 20px 40px rgba(8,145,178,.18).
Texture: Gradient aquatic blobs, SVG wave dividers between sections.
Core components: Morph blob, Wave divider, Ripple button, Fluid card, Orbit chip.
CSS tokens: --bg: #E8F6FA; --surface: #FFFFFF; --text: #0D2B3A; --accent: #0891B2; --accent-2: #FF7A59; --muted: #4A6575.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A large animated blob behind the headline, sections divided by SVG waves and cards with organic outlines that overlap.
Navigation: A wavy pill menu; the active item is a “droplet” that slides; a menu that expands out of a blob on phones.
Grid: Fluid composition on 8 columns; images break the frame through shapes.
Arrangement: Vertical stack.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Slow 700ms morphing, propagating ripples, blobs drifting over 12–20s.
Signature interactions: A slider that reshapes the blob; click ripples; a navigation droplet; pages that melt into each other.
Motion tokens: default duration 700ms, easing cubic-bezier(.5,0,.2,1).
States: hover: shape morphs and a ripple appears; active: ripple from the touch point
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: large blob plus six-column text. Tablet: smaller blob. Phone: one column, lower waves and a 60vw blob.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Right-angle corners, dense tables, blobs under long text, fast animation, more than two large shapes per screen.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A slider that reshapes the blob; click ripples; a navigation droplet; pages that melt into each other. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
