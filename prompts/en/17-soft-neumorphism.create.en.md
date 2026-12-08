# Soft Neumorphism — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Soft Neumorphism” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Dashboard, SaaS, Landing page. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Elements that look moulded from the same surface: raised or pressed into it. Smart-home dials and round controls are its natural ground.
Defining traits: relief, double shadows, monochrome, pressed buttons, rotary control.
Colour atmosphere: Mono / neutral. Shape language: Rounded. Theme: light.
Imagery direction: Simple geometric icons; no photography; circular indicators and progress rings.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Urbanist (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Urbanist (500), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.25 → h1 39.1px (fluid, using clamp()), h2 31.3px, h3 25px, h4 20px, body 16px, small 12.8px. Urbanist 700 for large values (40–72px), 500 for labels; dark text to compensate for low surface contrast.
Palette (HEX): Background #E4E9F1 · Surface #E4E9F1 · Text #2D3748 · Accent #3B5BDB · Accent 2 #C2410C · Muted text #4C5B70.
Contrast: text on background 9.8:1; text on surface 9.8:1; accent on background 4.6:1.
Monochrome light blue-grey, one blue for active state; shadows: one dark, one white.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 20px; border 1px solid transparent; shadow 8px 8px 16px #C2C9D6, -8px -8px 16px #FFFFFF.
Texture: Same colour on ground and elements; relief only through double shadow; labels in dark text.
Core components: Raised button, Pressed toggle, Dial, Soft slider, Status ring.
CSS tokens: --bg: #E4E9F1; --surface: #E4E9F1; --text: #2D3748; --accent: #3B5BDB; --accent-2: #C2410C; --muted: #4C5B70.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A smart-home panel: a large central dial, pressed toggles beneath and two circular indicators at the sides.
Navigation: Raised/pressed pill tabs; panel-style navigation; bottom tab bar with round buttons on phones.
Grid: A control panel on 2–3 columns; a 220px central dial.
Arrangement: Grid.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: 200ms shadow transitions (raised to pressed); dial with light inertia.
Signature interactions: A rotary dial dragged by mouse or finger; pressable toggles; live temperature readout; a contrast check.
Motion tokens: default duration 200ms, easing ease-in-out.
States: active: shadow turns inner (pressed); focus: mandatory 2px blue outline for accessibility
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: 3-column panel. Tablet: 2 columns. Phone: dial on top at full width, toggles in a 2×2 grid with 56px targets.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Elements indistinguishable from ground without a label, state shown only through shadow, light grey text, more than one accent.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A rotary dial dragged by mouse or finger; pressable toggles; live temperature readout; a contrast check. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
