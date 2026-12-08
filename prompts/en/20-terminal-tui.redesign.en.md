# Terminal / TUI — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Terminal / TUI” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, SaaS, Dashboard, Blog, Browser game. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
A terminal interface: monospace text, ASCII-framed panes and commands. Everything works from the keyboard.
Defining traits: monospace, ASCII frames, commands, block cursor, phosphor green, keyboard-first.
Colour atmosphere: Mono / neutral. Shape language: Sharp. Theme: dark.
Imagery direction: No photography: ASCII art, tables, bar charts drawn with characters.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — VT323 (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace; body — IBM Plex Mono (400), fallback ui-monospace, "SF Mono", Menlo, Consolas, monospace.
Scale: base 15px, ratio 1.2 → h1 31.1px (fluid, using clamp()), h2 25.9px, h3 21.6px, h4 18px, body 15px, small 12.5px. IBM Plex Mono 15px for all text, VT323 for large headings; 1.5 line height; no other font family.
Palette (HEX): Background #0C0F0A · Surface #141A10 · Text #CFE8C0 · Accent #7CFF6B · Accent 2 #FFB000 · Muted text #86A07A.
Contrast: text on background 14.7:1; text on surface 13.5:1; accent on background 15:1.
Green-black ground, pale green text, phosphor green accent and amber for warnings; no other colours.
Spacing: unit 8px (multiples); density: very dense.
Shapes and borders: radius 0; border 1px solid #3A5A2E; shadow none.
Texture: 4% scanlines, phosphor glow on text, frames drawn with box-drawing characters.
Core components: Prompt, Pane, Status line, Command palette, ASCII table.
CSS tokens: --bg: #0C0F0A; --surface: #141A10; --text: #CFE8C0; --accent: #7CFF6B; --accent-2: #FFB000; --muted: #86A07A.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: Two ASCII-framed panes: a file/project list on the left, a terminal with an active prompt on the right; a status line below.
Navigation: Commands (help, ls, cd, open) and keyboard shortcuts; a hidden menu opens with “?”; quick command buttons on phones.
Grid: Character grid (ch): 40–80ch panes, 1.5 line height.
Arrangement: Grid.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: No transitions; 1s blinking cursor; text appearing line by line.
Signature interactions: A working terminal: help, ls, open, theme, clear, whoami; arrow-key history; Tab autocompletion; colour themes.
Motion tokens: default duration 0ms, easing steps(1, end).
States: focus: blinking block cursor; hover: colour inversion; commands respond instantly
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: two panes. Tablet: stacked panes. Phone: a single pane, a quick-command bar and the system keyboard.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Rounded corners, shadows, proportional fonts, raster images, gradients, fade animations.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A working terminal: help, ls, open, theme, clear, whoami; arrow-key history; Tab autocompletion; colour themes. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
