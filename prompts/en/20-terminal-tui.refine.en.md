# Terminal / TUI — refine

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. The project already uses the “Terminal / TUI” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, SaaS, Dashboard, Blog, Browser game. Audit and refine it: typography, consistency, spacing, hierarchy, states, motion, responsive behaviour and performance. Keep the identity and base structure and reuse suitable components; do not rewrite what works.

## B. Visual direction
A terminal interface: monospace text, ASCII-framed panes and commands. Everything works from the keyboard.
Defining traits: monospace, ASCII frames, commands, block cursor, phosphor green, keyboard-first.
Colour atmosphere: Mono / neutral. Shape language: Sharp. Theme: dark.
Imagery direction: No photography: ASCII art, tables, bar charts drawn with characters.
The direction already exists: strengthen it through consistency and finesse, not through new decorative elements.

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
Compare the current values with the tokens below, report deviations and fix them; merge near-identical values into one token.

## D. Layout and visual architecture
Composition: Two ASCII-framed panes: a file/project list on the left, a terminal with an active prompt on the right; a status line below.
Navigation: Commands (help, ls, cd, open) and keyboard shortcuts; a hidden menu opens with “?”; quick command buttons on phones.
Grid: Character grid (ch): 40–80ch panes, 1.5 line height.
Arrangement: Grid.
Do not move the base structure (The essential pages inferred from the requirements). Adjust visual order, alignment, vertical rhythm and density; remove sections that repeat the same solution.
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
Inventory existing interactions, complete missing states (focus, active, disabled, error) and unify durations and easings; remove motion that serves no purpose.

## F. Responsive behaviour
Device behaviour: Desktop: two panes. Tablet: stacked panes. Phone: a single pane, a quick-command bar and the system keyboard.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Fix problematic breakpoints without changing the overall structure.

## G. Negative rules
Style-specific: Rounded corners, shadows, proportional fonts, raster images, gradients, fade animations.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not change the visual identity, routes or data structure.

## H. Implementation and verification
Begin with a list of issues ordered by severity, then apply small, verifiable changes; do not change architecture, routes or logic. Accessibility: at least 4.5:1 contrast, visible focus, 44px targets, prefers-reduced-motion. Performance: measure before and after (image size, layout shift, JavaScript). Verification: repeat browser tests at 360, 375, 768, 1280 and 1920 px and report what improved, what remains and what you chose not to touch.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A working terminal: help, ls, open, theme, clear, whoami; arrow-key history; Tab autocompletion; colour themes. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
