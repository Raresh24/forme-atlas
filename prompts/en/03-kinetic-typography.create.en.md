# Kinetic Typography — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Kinetic Typography” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Landing page, Blog. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Words are the interface: letters stretch, ripple and react to the pointer. Imagery plays second fiddle.
Defining traits: variable fonts, giant text, pointer reaction, marquee, typographic motion.
Colour atmosphere: Neon. Shape language: Sharp. Theme: dark.
Imagery direction: Almost no imagery; when present, monochrome cut-outs masked by letterforms.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Bricolage Grotesque (800), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — DM Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 18px, ratio 1.5 → h1 91.1px (fluid, using clamp()), h2 60.8px, h3 40.5px, h4 27px, body 18px, small 12px. Variable font with a weight axis (200–800); headings at 12–20vw, body 18px; tracking adjusted dynamically on hover.
Palette (HEX): Background #0E0E10 · Surface #17171A · Text #F5F2EA · Accent #D7FF3A · Accent 2 #FF4D8D · Muted text #A3A3A8.
Contrast: text on background 17.2:1; text on surface 16:1; accent on background 16.8:1.
Near-black ground, cream text, acid lime for the active word and a pink for errors or rare accents.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 999px; border 1px solid #F5F2EA; shadow none.
Texture: No textures; font size and weight are the texture.
Core components: Hero word, Marquee, Weight slider, Text scrambler, Pill CTA.
CSS tokens: --bg: #0E0E10; --surface: #17171A; --text: #F5F2EA; --accent: #D7FF3A; --accent-2: #FF4D8D; --muted: #A3A3A8.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A 20vw word dominates the first screen; secondary text sits on a single line beneath it and a marquee slices the page into sections.
Navigation: Oversized text links that change weight on hover; on phones a vertical list of words.
Grid: Free grid, headlines take full width, 8 columns for text.
Arrangement: Vertical stack.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Motion on transform and font-variation-settings, 420ms long ease-out; 30s marquee loop.
Signature interactions: The word tracks the pointer (weight and slant); a “type your word” field with motion presets; scramble on hover.
Motion tokens: default duration 420ms, easing cubic-bezier(.16,1,.3,1).
States: hover: font weight rises to 800 and letters part; focus: lime outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: 20vw word. Tablet: 16vw. Phone: 18vw over two lines, pointer effect replaced by touch and a slider.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Animating long paragraphs, moving letters under 14px, low contrast, more than two simultaneous effects.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: The word tracks the pointer (weight and slant); a “type your word” field with motion presets; scramble on hover. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
