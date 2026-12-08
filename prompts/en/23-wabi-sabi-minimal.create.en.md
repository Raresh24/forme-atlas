# Wabi-Sabi Minimal — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Wabi-Sabi Minimal” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Blog, Shop, Landing page. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Deliberately empty space, warm imperfection and a slow rhythm. Calm comes from what is missing.
Defining traits: negative space, vertical text, warm earth tones, quiet asymmetry, slow rhythm.
Colour atmosphere: Earthy. Shape language: Organic. Theme: light / dark.
Imagery direction: One image per screen, natural photographs in soft light, imperfect objects; no collages.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Cormorant Garamond (500), fallback Georgia, "Times New Roman", serif; body — Karla (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 17px, ratio 1.333 → h1 53.7px (fluid, using clamp()), h2 40.3px, h3 30.2px, h4 22.7px, body 17px, small 12.8px. Cormorant Garamond 500 at 40–72px (sometimes vertical), Karla 16px for text; generous spacing, no heavy capitals.
Palette (HEX): Background #EFEBE4 · Surface #F7F4EE · Text #2B2824 · Accent #8C4A2F · Accent 2 #5B6B5A · Muted text #6E675E.
Dark mode: Background #1B1916 · Surface #24211D · Text #EDE8DF · Accent #D08A68 · Accent 2 #9DB09B · Muted text #B2AA9D.
Contrast: text on background 12.3:1; text on surface 13.4:1; accent on background 5.6:1.
Paper cream, warm charcoal, muted rust and sage green; a deep-brown night mode.
Spacing: unit 12px (multiples); density: very airy.
Shapes and borders: radius 2px; border 1px solid rgba(43,40,36,.18); shadow none.
Texture: Warm paper with faint grain; one imperfect ink line as divider.
Core components: Vertical title, Ink line, Quiet card, Slow reveal, Season switch.
CSS tokens: --bg: #EFEBE4; --surface: #F7F4EE; --text: #2B2824; --accent: #8C4A2F; --accent-2: #5B6B5A; --muted: #6E675E.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A vertical title on the right, one short paragraph bottom-left, one large photograph with generous air and a single ink line.
Navigation: Three small vertical links on the margin; they appear only when needed on scroll; a single word “Menu” on phones.
Grid: 10–15% side margins; content on 5 of 12 columns, plenty of air.
Arrangement: Quiet asymmetry.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Slow (900ms), rare reveals; no parallax; mood shifts with the season, not with effects.
Signature interactions: A season switch that slowly shifts the palette; text that surfaces slowly on scroll; an optional kettle sound off by default.
Motion tokens: default duration 900ms, easing cubic-bezier(.25,.1,.25,1).
States: hover: opacity rises slowly (900ms); focus: thick underline; active: no aggressive animation
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: wide margins, vertical title. Tablet: 8% margins. Phone: the title turns horizontal, one image per screen, 20px margins.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: More than one focal element per screen, saturated colour, shadowed cards, decorative icons, more than two typefaces.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A season switch that slowly shifts the palette; text that surfaces slowly on scroll; an optional kettle sound off by default. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
