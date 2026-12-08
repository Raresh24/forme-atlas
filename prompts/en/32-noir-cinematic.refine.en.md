# Noir Cinematic — refine

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. The project already uses the “Noir Cinematic” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Landing page, Blog, Shop. Audit and refine it: typography, consistency, spacing, hierarchy, states, motion, responsive behaviour and performance. Keep the identity and base structure and reuse suitable components; do not rewrite what works.

## B. Visual direction
A widescreen with black bars, dramatic light and subtitles. Every section is a scene with its own timing.
Defining traits: letterbox, dramatic contrast, subtitles, scenes, film strip, signal red.
Colour atmosphere: Dark. Shape language: Sharp. Theme: dark.
Imagery direction: Dramatic black-and-white photographs with a single light source; film strips as navigation.
The direction already exists: strengthen it through consistency and finesse, not through new decorative elements.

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
Compare the current values with the tokens below, report deviations and fix them; merge near-identical values into one token.

## D. Layout and visual architecture
Composition: A 21:9 frame with the title in the lower third like a subtitle, a timecode in the corner and a film strip of scenes beneath.
Navigation: A film strip of numbered scenes; arrows as a timeline; vertical scenes with a pinned timecode on phones.
Grid: Centred 21:9 frames; titles on the lower third (rule of thirds).
Arrangement: Split.
Do not move the base structure (The essential pages inferred from the requirements). Adjust visual order, alignment, vertical rhythm and density; remove sections that repeat the same solution.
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
Inventory existing interactions, complete missing states (focus, active, disabled, error) and unify durations and easings; remove motion that serves no purpose.

## F. Responsive behaviour
Device behaviour: Desktop: 21:9 frame plus strip. Tablet: 16:9 frame. Phone: 4:5 frame with thinner bars, horizontally scrolling scenes.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Fix problematic breakpoints without changing the overall structure.

## G. Negative rules
Style-specific: Vivid colour, rounded corners, shadowed cards, small grey text on black, more than one red accent per screen.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not change the visual identity, routes or data structure.

## H. Implementation and verification
Begin with a list of issues ordered by severity, then apply small, verifiable changes; do not change architecture, routes or logic. Accessibility: at least 4.5:1 contrast, visible focus, 44px targets, prefers-reduced-motion. Performance: measure before and after (image size, layout shift, JavaScript). Verification: repeat browser tests at 360, 375, 768, 1280 and 1920 px and report what improved, what remains and what you chose not to touch.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A timeline scrubber that changes scene; toggleable subtitles; a thumbnail film strip; a “cinema” mode with wider bars. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
