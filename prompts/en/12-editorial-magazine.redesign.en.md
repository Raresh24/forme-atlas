# Editorial Magazine — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Editorial Magazine” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Blog, Portfolio, Education, Landing page. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
Magazine rhythm: serif headlines, columns, drop caps and pull quotes. Content is treated as a publication.
Defining traits: serifs, columns, drop cap, pull quote, large photography, vertical rhythm.
Colour atmosphere: Mono / neutral. Shape language: Sharp. Theme: light.
Imagery direction: Large editorial photographs with captions; straight crops, no rounded corners.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Playfair Display (800), fallback Georgia, "Times New Roman", serif; body — Source Serif 4 (400), fallback Georgia, "Times New Roman", serif.
Scale: base 18px, ratio 1.414 → h1 72px (fluid, using clamp()), h2 50.9px, h3 36px, h4 25.5px, body 18px, small 12.7px. Playfair Display 800 at 48–96px for headlines, Source Serif 4 at 18–19px for text (line-height 1.65), small-caps captions.
Palette (HEX): Background #FAF7F2 · Surface #FFFFFF · Text #1A1816 · Accent #B3261E · Accent 2 #1A1816 · Muted text #6B655C.
Contrast: text on background 16.6:1; text on surface 17.7:1; accent on background 6.1:1.
Cream paper, near-black ink and one magazine red for drop caps and rules.
Spacing: unit 8px (multiples); density: dense.
Shapes and borders: radius 0; border 1px solid #1A1816; shadow none.
Texture: Flat warm paper; thin and double rules for separation.
Core components: Masthead, Drop cap, Pull quote, Byline, Caption.
CSS tokens: --bg: #FAF7F2; --surface: #FFFFFF; --text: #1A1816; --accent: #B3261E; --accent-2: #1A1816; --muted: #6B655C.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A masthead with a large title and a double rule, then a two-column article with a drop cap, a pull quote and a full-bleed image.
Navigation: Masthead navigation with sections (Culture, Design, Tech) and a reading progress bar; sectioned menu rows on phones.
Grid: Text on 2–3 columns with 32px gutters, images breaking out of the column.
Arrangement: Editorial.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Almost static; images fade in over 240ms; the progress bar follows scroll.
Signature interactions: Reading mode: adjustable text size and column count; pull-quote hover highlights the passage; progress bar.
Motion tokens: default duration 240ms, easing ease-out.
States: hover: links get a red underline; focus: 2px outline; reading position is preserved
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: three text columns. Tablet: two. Phone: one 18px column, drop cap kept, full-width pull quote.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Sans-serif for long text, shadowed cards, multiple colours, decorative animation, lines longer than 75 characters.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: Reading mode: adjustable text size and column count; pull-quote hover highlights the passage; progress bar. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
