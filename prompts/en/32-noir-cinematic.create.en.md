# Noir Cinematic — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Noir Cinematic” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Landing page, Blog, Shop. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
A widescreen with black bars, dramatic light and subtitles. Every section is a scene with its own timing.
Defining traits: letterbox, dramatic contrast, subtitles, scenes, film strip, signal red.
Colour atmosphere: Dark. Shape language: Sharp. Theme: dark.
Imagery direction: Dramatic black-and-white photographs with a single light source; film strips as navigation.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Bebas Neue (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Courier Prime (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scale: base 17px, ratio 1.414 → h1 68px (fluid, using clamp()), h2 48.1px, h3 34px, h4 24px, body 17px, small 12px. Bebas Neue at 56–140px with wide tracking, Courier Prime 18px for subtitles and text.
Palette (HEX): Background #0A0A0B · Surface #141416 · Text #ECE7DD · Accent #C1121F · Accent 2 #8D99AE · Muted text #A09A8E.
Contrast: text on background 16.1:1; text on surface 14.9:1; accent on background 3.2:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Black, bone white, signal red for rare accents and steel grey for secondary text.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 0; border 1px solid rgba(236,231,221,.14); shadow 0 0 120px rgba(0,0,0,.8) inset.
Texture: Vignette, 6% film grain, 12vh black bars top and bottom.
Core components: Letterbox frame, Subtitle line, Scene index, Film strip, Timecode.
CSS tokens: --bg: #0A0A0B; --surface: #141416; --text: #ECE7DD; --accent: #C1121F; --accent-2: #8D99AE; --muted: #A09A8E.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A 21:9 frame with the title in the lower third like a subtitle, a timecode in the corner and a film strip of scenes beneath.
Navigation: A film strip of numbered scenes; arrows as a timeline; vertical scenes with a pinned timecode on phones.
Grid: Centred 21:9 frames; titles on the lower third (rule of thirds).
Arrangement: Split.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Slow 700ms transitions, fades through black, quick cuts on scene change; subtitles appearing line by line.
Signature interactions: A timeline scrubber that changes scene; toggleable subtitles; a thumbnail film strip; a “cinema” mode with wider bars.
Motion tokens: default duration 700ms, easing cubic-bezier(.4,0,.2,1).
States: hover: frame brightens; active: 120ms quick cut; focus: red outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: 21:9 frame plus strip. Tablet: 16:9 frame. Phone: 4:5 frame with thinner bars, horizontally scrolling scenes.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Vivid colour, rounded corners, shadowed cards, small grey text on black, more than one red accent per screen.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A timeline scrubber that changes scene; toggleable subtitles; a thumbnail film strip; a “cinema” mode with wider bars. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
