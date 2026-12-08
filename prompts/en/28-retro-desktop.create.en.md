# Retro Desktop — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Retro Desktop” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Browser game, Education, Blog. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
A miniature desktop in the browser: draggable windows, icons, a taskbar. Navigation becomes a game of arranging things.
Defining traits: draggable windows, desktop icons, taskbar, bevel borders, nostalgia.
Colour atmosphere: Mono / neutral. Shape language: Sharp. Theme: light.
Imagery direction: Original pixelated 32×32 icons, small illustrations in windows; no large photography.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Silkscreen (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace; body — Courier Prime (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scale: base 15px, ratio 1.2 → h1 31.1px (fluid, using clamp()), h2 25.9px, h3 21.6px, h4 18px, body 15px, small 12.5px. Silkscreen for title bars and menus at 12–14px, Courier Prime 15px for content; short uppercase.
Palette (HEX): Background #C9C9C9 · Surface #FFFFFF · Text #111111 · Accent #000080 · Accent 2 #B22222 · Muted text #4A4A4A.
Contrast: text on background 11.4:1; text on surface 18.9:1; accent on background 9.7:1.
Desktop teal (extra colour #2F6F73), window grey, navy title bar, red for close; black on grey.
Spacing: unit 4px (multiples); density: dense.
Shapes and borders: radius 0; border 2px outset #FFFFFF; shadow 2px 2px 0 #000000.
Texture: Bevel borders (white top-left, dark grey bottom-right), flat desktop ground with a faint pattern.
Core components: Window, Title bar, Taskbar, Desktop icon, Dialog.
CSS tokens: --bg: #C9C9C9; --surface: #FFFFFF; --text: #111111; --accent: #000080; --accent-2: #B22222; --muted: #4A4A4A.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A teal desktop with four icons on the left, two overlapping open windows and a taskbar with a clock at the bottom.
Navigation: Double-click (or Enter) on icons opens windows; the taskbar switches between them; an app list with one window at a time on phones.
Grid: Free desktop: icons on an 80px grid, 320–520px windows.
Arrangement: Layered.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: No animation; windows appear instantly, minimise is instant; a dotted outline while moving.
Signature interactions: Windows dragged by mouse, brought to front, minimised and closed; icons opened with double-click or Enter; live clock.
Motion tokens: default duration 0ms, easing steps(1, end).
States: active: border turns inset; focus: active window with a blue title bar; inactive window grey
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: free windows. Tablet: windows up to 70% width. Phone: one maximised window, the taskbar becomes a switcher.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Gradients, rounding, blur shadows, windows under 240px, copying any real operating system or its logos.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Windows dragged by mouse, brought to front, minimised and closed; icons opened with double-click or Enter; live clock. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
