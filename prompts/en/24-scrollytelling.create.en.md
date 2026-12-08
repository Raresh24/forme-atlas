# Scrollytelling — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Scrollytelling” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Blog, Education, Portfolio, Landing page. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Scrolling is the direction: scenes pinned to the screen that transform as you read. A story with a beginning and an end.
Defining traits: pinned scenes, scroll progress, chapters, narrative transitions, sticky.
Colour atmosphere: Dark. Shape language: Sharp. Theme: dark.
Imagery direction: Vector diagrams and maps that transform between steps; full-bleed photographs in key chapters.
The direction must be visible on the first screen without explanation.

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
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A sticky scene on the right half (a diagram that transforms) and text steps on the left; a chapter marker on the edge.
Navigation: A chapter marker on the edge with progress; direct jump to a chapter; a “skip the story” button; a top progress bar on phones.
Grid: A sticky 100vh scene plus a scrolling 420px text column.
Arrangement: Vertical stack.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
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
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: scene and text in two halves. Tablet: 50vh sticky scene on top. Phone: small sticky scene on top, text below, steps at 70vh.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Scroll traps, animation that hides text, steps with no static alternative, scenes longer than 200vh.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A scene that changes per step; jumpable chapters; a draggable time cursor; a “read without animation” variant. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
