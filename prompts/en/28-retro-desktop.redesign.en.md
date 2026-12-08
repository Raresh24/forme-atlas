# Retro Desktop — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Retro Desktop” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Browser game, Education, Blog. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
A miniature desktop in the browser: draggable windows, icons, a taskbar. Navigation becomes a game of arranging things.
Defining traits: draggable windows, desktop icons, taskbar, bevel borders, nostalgia.
Colour atmosphere: Mono / neutral. Shape language: Sharp. Theme: light.
Imagery direction: Original pixelated 32×32 icons, small illustrations in windows; no large photography.
The direction replaces the old look: leave no traces of the previous style in migrated components.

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
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A teal desktop with four icons on the left, two overlapping open windows and a taskbar with a clock at the bottom.
Navigation: Double-click (or Enter) on icons opens windows; the taskbar switches between them; an app list with one window at a time on phones.
Grid: Free desktop: icons on an 80px grid, 320–520px windows.
Arrangement: Layered.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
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
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: free windows. Tablet: windows up to 70% width. Phone: one maximised window, the taskbar becomes a switcher.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Gradients, rounding, blur shadows, windows under 240px, copying any real operating system or its logos.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Windows dragged by mouse, brought to front, minimised and closed; icons opened with double-click or Enter; live clock. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
