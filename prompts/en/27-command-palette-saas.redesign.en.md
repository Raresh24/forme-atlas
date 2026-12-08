# Command-Palette SaaS — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Command-Palette SaaS” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: SaaS, Dashboard, Landing page. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Everything works from the keyboard: a ⌘K command palette, thin lines and an interface that gets out of the user's way.
Defining traits: command palette, shortcuts, hairlines, medium density, clear focus, dual theme.
Colour atmosphere: Mono / neutral. Shape language: Rounded. Theme: light / dark.
Imagery direction: No large illustrations; product screenshots in thin frames; 16px line icons.
The direction replaces the old look: leave no traces of the previous style in migrated components.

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
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A task board in three columns (rail, list, details) and, above it, a centred command palette with grouped results.
Navigation: Primary navigation through ⌘K and the rail; G-then-I style shortcuts; a search button opening the palette on phones.
Grid: 220px rail, 360px list and a detail panel; centred 560px palette.
Arrangement: Centred.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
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
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: three columns plus palette. Tablet: hidden rail, two columns. Phone: one column, full-screen palette, hidden shortcuts.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Mouse-only features, shortcuts without visible hints, more than one accent, stock illustrations, stacked modals.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A working palette: filters commands, arrow navigation, Enter executes (switch theme, create task, move task); shortcut chips. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
