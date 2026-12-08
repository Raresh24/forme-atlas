# Dopamine Playful — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Dopamine Playful” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Education, Browser game, Shop, Landing page. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Bright colour, round shapes, rewards and mascots. Every small action produces a small smile.
Defining traits: bright colour, roundness, rewards, streaks, mascot, confetti.
Colour atmosphere: Vivid. Shape language: Rounded. Theme: light.
Imagery direction: An original mascot from simple shapes, chunky icons, dotted backgrounds; no realistic photography.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Lilita One (400), fallback Impact, "Arial Black", system-ui, sans-serif; body — Baloo 2 (500), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 18px, ratio 1.25 → h1 43.9px (fluid, using clamp()), h2 35.2px, h3 28.1px, h4 22.5px, body 18px, small 14.4px. Lilita One for headings and buttons at 28–64px, Baloo 2 500 for text at 18px; round letterforms, no hairlines.
Palette (HEX): Background #FFEE9E · Surface #FFFFFF · Text #2B1B4D · Accent #FF3D8B · Accent 2 #2D9CFF · Muted text #5B4C80.
Contrast: text on background 13.2:1; text on surface 15.4:1; accent on background 2.9:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Butter-yellow ground, hot pink, sky blue, yellow and green; deep indigo text for contrast.
Spacing: unit 8px (multiples); density: medium.
Shapes and borders: radius 24px; border 3px solid #2B1B4D; shadow 0 6px 0 #2B1B4D.
Texture: Cream ground with coloured dots; simple mascot shapes.
Core components: Chunky button, Lesson card, Streak flame, Progress bar, Confetti.
CSS tokens: --bg: #FFEE9E; --surface: #FFFFFF; --text: #2B1B4D; --accent: #FF3D8B; --accent-2: #2D9CFF; --muted: #5B4C80.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A lesson: a mascot in the corner, a big question, four answer buttons, a progress bar above and a streak counter.
Navigation: A bottom tab bar with large icons and labels; a side rail on desktop; progress always visible.
Grid: Lesson cards on 2–3 columns, a wide progress bar, a mascot pinned to a corner.
Arrangement: Grid.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: 260ms elastic hops, confetti on success, an animated streak flame; all can be switched off.
Signature interactions: A daily quiz with instant feedback, confetti and a streak; the mascot reacts; progress climbing.
Motion tokens: default duration 260ms, easing cubic-bezier(.3,1.7,.5,1).
States: hover: button hops 3px; active: shadow vanishes (pressed); correct answer: confetti
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: rail plus a 720px lesson. Tablet: centred lesson. Phone: full-screen lesson, bottom tab bar, 64px buttons.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Rewards that pressure or manipulate, colour without contrast, thin text, copied mascots, guilt-tripping on error.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A daily quiz with instant feedback, confetti and a streak; the mascot reacts; progress climbing. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
