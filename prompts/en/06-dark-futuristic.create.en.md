# Dark Futuristic — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Dark Futuristic” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Dashboard, Browser game, SaaS, Landing page. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
A command-centre interface: angular panels, telemetry and neon signals on deep black. It feels like mission control.
Defining traits: HUD, clipped corners, telemetry, monospace, neon, scanning.
Colour atmosphere: Neon. Shape language: Sharp. Theme: dark.
Imagery direction: Vector graphics: radars, grids, heat maps; no photography, only diagrams and signals.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Chakra Petch (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — JetBrains Mono (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scale: base 15px, ratio 1.25 → h1 36.6px (fluid, using clamp()), h2 29.3px, h3 23.4px, h4 18.8px, body 15px, small 12px. Chakra Petch in uppercase for technical headings, 13–15px JetBrains Mono for values; tabular figures everywhere.
Palette (HEX): Background #04070A · Surface #0B1318 · Text #D6FFF5 · Accent #00F0B5 · Accent 2 #FF3B6B · Muted text #7FA6A0.
Contrast: text on background 18.7:1; text on surface 17.4:1; accent on background 13.6:1.
Deep black, neon mint for normal state, red-pink for alerts; luminous green-white text.
Spacing: unit 6px (multiples); density: very dense.
Shapes and borders: radius 0; border 1px solid rgba(0,240,181,.45); shadow 0 0 24px rgba(0,240,181,.18).
Texture: 3% scanlines and dotted grid; corners clipped with clip-path.
Core components: HUD panel, Radar, Readout, Console input, Status LED.
CSS tokens: --bg: #04070A; --surface: #0B1318; --text: #D6FFF5; --accent: #00F0B5; --accent-2: #FF3B6B; --muted: #7FA6A0.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A large radar at the centre framed by four telemetry panels and a command console below; every panel has bracketed corners.
Navigation: A status bar on top with clock and codes; primary navigation is a vertical icon rail with short labels; becomes a bottom tab bar on phones.
Grid: Modular panels on 12 columns, 12px gutters, corner-bracketed frames.
Arrangement: Grid.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Stepped motion and 1.2s pulses; radar sweep in 4s; no fluid easing, for a technical-screen feel.
Signature interactions: A radar with selectable targets; a console with real commands (scan, ping, lock); layer toggles; live-updating readouts.
Motion tokens: default duration 180ms, easing steps(6, end).
States: hover: frame lights up and a reticle appears; active: 80ms flash
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: radar plus four panels. Tablet: radar on top, 2×2 panel grid. Phone: collapsible panels, full-width radar, bottom tab bar.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Rounded corners, pastels, warm photography, heavy glow on long text, continuous text animation.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A radar with selectable targets; a console with real commands (scan, ping, lock); layer toggles; live-updating readouts. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
