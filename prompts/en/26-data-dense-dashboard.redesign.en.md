# Data-Dense Dashboard — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Data-Dense Dashboard” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Dashboard, SaaS. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
As much useful information on screen as possible: tables, sparklines, filters and small figures. Efficiency beats decoration.
Defining traits: tables, sparklines, filters, tabular figures, high density, keyboard.
Colour atmosphere: Mono / neutral. Shape language: Sharp. Theme: light / dark.
Imagery direction: Only charts and icons; in-cell sparklines; no photography.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — IBM Plex Sans (600), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — IBM Plex Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 13px, ratio 1.2 → h1 27px (fluid, using clamp()), h2 22.5px, h3 18.7px, h4 15.6px, body 13px, small 10.8px. IBM Plex Sans 13px for tables, 600 for labels, tabular figures; KPI values at 28px.
Palette (HEX): Background #D5DDE7 · Surface #F4F6F9 · Text #1C2430 · Accent #0B7285 · Accent 2 #C2410C · Muted text #4A5668.
Dark mode: Background #0D1117 · Surface #151B23 · Text #E6EDF3 · Accent #39C5CF · Accent 2 #FF9F43 · Muted text #9BA7B4.
Contrast: text on background 11.4:1; text on surface 14.4:1; accent on background 4.1:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Neutral blue-grey, teal for selection and main data, orange for alerts; semantics via text and icons.
Spacing: unit 4px (multiples); density: very dense.
Shapes and borders: radius 4px; border 1px solid #CBD3DD; shadow none.
Texture: No textures; hairlines, subtle zebra rows.
Core components: Data table, Sparkline, Filter bar, KPI strip, Status badge.
CSS tokens: --bg: #D5DDE7; --surface: #F4F6F9; --text: #1C2430; --accent: #0B7285; --accent-2: #C2410C; --muted: #4A5668.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A header with filters, a strip of five KPIs, a main chart and a sortable table with 32px rows; a side detail panel.
Navigation: A side rail with icons and tooltips, breadcrumb on top; keyboard shortcuts; bottom menu and horizontally scrolling tables on phones.
Grid: 56px side rail, 44px header, 12-column content area with 8px gaps.
Arrangement: Grid.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Only 120ms on hover and selection; charts update instantly, no long animation.
Signature interactions: Working filters, column sorting, row selection updating the chart and detail panel; light/dark theme.
Motion tokens: default duration 120ms, easing ease-out.
States: hover: row highlight; selected: accent left border; focus: 2px outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: rail plus 12 columns. Tablet: detail panel under the table. Phone: KPI carousel, pinned-column table, filters in a bottom sheet.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Large padded cards, decorative animation, meaningless colour, proportional figures, 3D charts.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Working filters, column sorting, row selection updating the chart and detail panel; light/dark theme. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
