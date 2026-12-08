# Accessible Calm — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Accessible Calm” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Education, SaaS, Blog, Shop, Landing page. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
High contrast, large targets, clear text and minimal motion. Calm comes from predictability, not decoration.
Defining traits: AAA contrast, large targets, single column, clear errors, reduced motion.
Colour atmosphere: Pastel. Shape language: Rounded. Theme: light / dark.
Imagery direction: Simple illustrations with alt text; photography with a clear subject; no text baked into images.
The direction must be visible on the first screen without explanation.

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
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: One column: heading, short explanation, then a form with labels above fields and a help line attached below each field.
Navigation: A “Skip to content” link, a simple bar with three labelled destinations; breadcrumbs where needed.
Grid: Single 680px column with 24–32px vertical spacing.
Arrangement: Vertical stack.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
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
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: centred 680px column with side help. Tablet: the same column. Phone: 16px margins, full-width buttons, 18px text kept.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Targets under 44px, colour as the only cue, placeholders instead of labels, autoplay, short timeouts.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Form validation with clear messages and focus moved to the first error; a text-size control; light/dark mode. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
