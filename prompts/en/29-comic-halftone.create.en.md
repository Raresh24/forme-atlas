# Comic Halftone — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Comic Halftone” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Education, Landing page, Blog, Browser game, Portfolio. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Comic panels, halftone dots, onomatopoeia and speech bubbles. The story is read frame by frame.
Defining traits: panels, halftone dots, speech bubbles, onomatopoeia, black outlines.
Colour atmosphere: Vivid. Shape language: Sharp. Theme: light.
Imagery direction: Thick-outline vector illustrations, photographs converted to halftone; speed effects.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Bangers (400), fallback Impact, "Arial Black", system-ui, sans-serif; body — Comic Neue (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 18px, ratio 1.333 → h1 56.8px (fluid, using clamp()), h2 42.6px, h3 32px, h4 24px, body 18px, small 13.5px. Bangers for titles and onomatopoeia at 40–96px, Comic Neue 700 for bubbles at 17px; capitals in bubbles.
Palette (HEX): Background #FFF3C4 · Surface #FFFFFF · Text #14141E · Accent #E71D36 · Accent 2 #2EC4B6 · Muted text #4A4A5E.
Contrast: text on background 16.4:1; text on surface 18.3:1; accent on background 4.1:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Paper yellow, red, teal, blue and ink black; halftone dots in primary colours.
Spacing: unit 8px (multiples); density: dense.
Shapes and borders: radius 0; border 4px solid #14141E; shadow 6px 6px 0 #14141E.
Texture: Halftone dots (6px radial-gradient), speed lines, thick ink borders.
Core components: Panel, Speech bubble, Burst, Caption box, Halftone fill.
CSS tokens: --bg: #FFF3C4; --surface: #FFFFFF; --text: #14141E; --accent: #E71D36; --accent-2: #2EC4B6; --muted: #4A4A5E.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A page of five or six panels of different sizes, an explosive title, a bubble with text and a final call-to-action panel.
Navigation: Navigation by pages and panels: corner arrows, page numbering; panels stacked on phones.
Grid: Comic page: a 3×3 panel grid with panels spanning 1–2 cells.
Arrangement: Grid.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Panels entering with a small zoom (180ms); onomatopoeia popping in with a bounce; no continuous motion.
Signature interactions: A speech-bubble editor: type the line and pick a style (speech, thought, shout); panels flipped on click; a POW effect on action.
Motion tokens: default duration 180ms, easing cubic-bezier(.3,1.5,.5,1).
States: hover: panel tilts 1°; active: a “POW!” burst appears; focus: yellow outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: 3×3 panel grid. Tablet: two columns. Phone: panels stacked, bubbles still partly overlapping.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Fine gradients, soft shadows, elegant fonts, perfectly aligned panels, halftone behind long text.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A speech-bubble editor: type the line and pick a style (speech, thought, shout); panels flipped on click; a POW effect on action. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
