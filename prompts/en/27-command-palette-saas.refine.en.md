# Command-Palette SaaS — refine

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. The project already uses the “Command-Palette SaaS” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: SaaS, Dashboard, Landing page. Audit and refine it: typography, consistency, spacing, hierarchy, states, motion, responsive behaviour and performance. Keep the identity and base structure and reuse suitable components; do not rewrite what works.

## B. Visual direction
Everything works from the keyboard: a ⌘K command palette, thin lines and an interface that gets out of the user's way.
Defining traits: command palette, shortcuts, hairlines, medium density, clear focus, dual theme.
Colour atmosphere: Mono / neutral. Shape language: Rounded. Theme: light / dark.
Imagery direction: No large illustrations; product screenshots in thin frames; 16px line icons.
The direction already exists: strengthen it through consistency and finesse, not through new decorative elements.

## C. Design system
Typography: headings — Inter Tight (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Inter (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 14px, ratio 1.2 → h1 29px (fluid, using clamp()), h2 24.2px, h3 20.2px, h4 16.8px, body 14px, small 11.7px. Inter Tight 600 for 20–40px headings, Inter 14px for UI, JetBrains Mono for kbd chips.
Palette (HEX): Background #FAFAFB · Surface #FFFFFF · Text #14151A · Accent #5B5BD6 · Accent 2 #12A594 · Muted text #60646C.
Dark mode: Background #0C0C0F · Surface #16161B · Text #EDEDEF · Accent #8E8EF0 · Accent 2 #3DD6C3 · Muted text #9B9BA5.
Contrast: text on background 17.5:1; text on surface 18.2:1; accent on background 5.1:1.
Cool white or soft black, one indigo for focus and actions, a teal for success; grey for everything else.
Spacing: unit 4px (multiples); density: medium.
Shapes and borders: radius 10px; border 1px solid rgba(20,21,26,.10); shadow 0 8px 30px rgba(20,21,26,.12).
Texture: No textures; a faint top edge light on raised surfaces.
Core components: Command palette, Kbd chip, List row, Detail panel, Toast.
CSS tokens: --bg: #FAFAFB; --surface: #FFFFFF; --text: #14151A; --accent: #5B5BD6; --accent-2: #12A594; --muted: #60646C.
Compare the current values with the tokens below, report deviations and fix them; merge near-identical values into one token.

## D. Layout and visual architecture
Composition: A task board in three columns (rail, list, details) and, above it, a centred command palette with grouped results.
Navigation: Primary navigation through ⌘K and the rail; G-then-I style shortcuts; a search button opening the palette on phones.
Grid: 220px rail, 360px list and a detail panel; centred 560px palette.
Arrangement: Centred.
Do not move the base structure (The essential pages inferred from the requirements). Adjust visual order, alignment, vertical rhythm and density; remove sections that repeat the same solution.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Only 140ms for palette open and highlight; no decorative motion.
Signature interactions: A working palette: filters commands, arrow navigation, Enter executes (switch theme, create task, move task); shortcut chips.
Motion tokens: default duration 140ms, easing cubic-bezier(.2,0,0,1).
States: focus: 2px indigo ring; active row highlighted; shortcuts shown in kbd chips
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Inventory existing interactions, complete missing states (focus, active, disabled, error) and unify durations and easings; remove motion that serves no purpose.

## F. Responsive behaviour
Device behaviour: Desktop: three columns plus palette. Tablet: hidden rail, two columns. Phone: one column, full-screen palette, hidden shortcuts.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Fix problematic breakpoints without changing the overall structure.

## G. Negative rules
Style-specific: Mouse-only features, shortcuts without visible hints, more than one accent, stock illustrations, stacked modals.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not change the visual identity, routes or data structure.

## H. Implementation and verification
Begin with a list of issues ordered by severity, then apply small, verifiable changes; do not change architecture, routes or logic. Accessibility: at least 4.5:1 contrast, visible focus, 44px targets, prefers-reduced-motion. Performance: measure before and after (image size, layout shift, JavaScript). Verification: repeat browser tests at 360, 375, 768, 1280 and 1920 px and report what improved, what remains and what you chose not to touch.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A working palette: filters commands, arrow navigation, Enter executes (switch theme, create task, move task); shortcut chips. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
