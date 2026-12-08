# Neon Maximalism — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Neon Maximalism” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Landing page, Portfolio, Shop. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
More is more: layers, neon, flickering text and overlapping marquees. A club at night, in the browser.
Defining traits: neon, layers, glitch, marquee, overlaps, maximum contrast.
Colour atmosphere: Neon. Shape language: Sharp. Theme: dark.
Imagery direction: Geometric shapes, vector stickers, neon-duotone photographs; no delicate imagery.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Monoton (400), fallback Impact, "Arial Black", system-ui, sans-serif; body — Rajdhani (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 18px, ratio 1.5 → h1 91.1px (fluid, using clamp()), h2 60.8px, h3 40.5px, h4 27px, body 18px, small 12px. Monoton only for short 48–120px titles, Rajdhani 700 at 18px for text; multiple sizes inside one title.
Palette (HEX): Background #0A0A0A · Surface #151515 · Text #FFFFFF · Accent #C6FF00 · Accent 2 #FF2D95 · Muted text #B0B0B0.
Contrast: text on background 19.8:1; text on surface 18.3:1; accent on background 16.7:1.
Black, acid lime, magenta; cyan and violet as secondary layers; pure white for reading text.
Spacing: unit 8px (multiples); density: very dense.
Shapes and borders: radius 0; border 2px solid #C6FF00; shadow 0 0 12px #C6FF00, 0 0 36px rgba(198,255,0,.5).
Texture: Triple-layer text glow (text-shadow), scanlines, grain.
Core components: Neon sign, Marquee, Glitch title, Sticker burst, Flicker button.
CSS tokens: --bg: #0A0A0A; --surface: #151515; --text: #FFFFFF; --accent: #C6FF00; --accent-2: #FF2D95; --muted: #B0B0B0.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A giant neon sign at centre, three overlapping diagonal marquees and sticker bursts breaking out of the screen edge.
Navigation: Large links as lit neon signs; a full-screen menu with marquee; a large sticker button on phones.
Grid: Overlapping layered composition; marquees at −4°.
Arrangement: Layered.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Stepped flicker, 12s continuous marquee, 180ms glitch; all disabled under prefers-reduced-motion.
Signature interactions: A neon-sign builder: type the text, pick the colour and flicker intensity; stickers that burst on click.
Motion tokens: default duration 180ms, easing steps(3, end).
States: hover: 180ms flicker and colour invert; focus: double neon outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: all layers. Tablet: two marquees. Phone: one marquee, neon sign at 90% width, fewer stickers.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Long text on layers, motion with no off switch, more than three effects on one word, low contrast on reading text.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A neon-sign builder: type the text, pick the colour and flicker intensity; stickers that burst on click. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
