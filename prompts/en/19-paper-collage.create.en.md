# Paper Collage — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Paper Collage” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Portfolio, Blog, Education, Shop. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Scraps of paper, tape, torn photographs and handwritten notes. It looks made with scissors and glue.
Defining traits: torn paper, tape, rotated photos, handwriting, layers, texture.
Colour atmosphere: Earthy. Shape language: Organic. Theme: light.
Imagery direction: Photos cut with white or torn borders, stickers, cut shapes; paper textures.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Permanent Marker (400), fallback Impact, "Arial Black", system-ui, sans-serif; body — Special Elite (400), fallback Georgia, "Times New Roman", serif.
Scale: base 17px, ratio 1.333 → h1 53.7px (fluid, using clamp()), h2 40.3px, h3 30.2px, h4 22.7px, body 17px, small 12.8px. Permanent Marker for 40–72px headlines, Special Elite (typewriter) 17px for text, occasional handwritten notes.
Palette (HEX): Background #E8DFCF · Surface #FBF8F1 · Text #231F1A · Accent #E63946 · Accent 2 #2A6F97 · Muted text #5E5547.
Contrast: text on background 12.4:1; text on surface 15.4:1; accent on background 3.2:1 (use the accent only for large or UI elements at 3:1 minimum, not for small text).
Kraft, cream, ink black, print red and blue; yellow for notes.
Spacing: unit 8px (multiples); density: dense.
Shapes and borders: radius 2px; border 1px solid rgba(35,31,26,.25); shadow 2px 4px 10px rgba(35,31,26,.28).
Texture: Kraft paper with fibres, torn edges (clip-path), translucent tape.
Core components: Taped photo, Torn note, Sticker, Paper tab, Marker underline.
CSS tokens: --bg: #E8DFCF; --surface: #FBF8F1; --text: #231F1A; --accent: #E63946; --accent-2: #2A6F97; --muted: #5E5547.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A workbench: photos fixed with tape, marker headlines on paper strips and a board where pieces can be moved.
Navigation: Notebook tabs with paper labels on the side; a horizontal tab strip on phones.
Grid: Free composition on a 6-column skeleton; every piece rotated between −6° and 6°.
Arrangement: Scattered.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Pieces straighten on hover, drop in with a bounce on load, move by dragging; no continuous animation.
Signature interactions: An interactive collage: drag stickers and photos onto a board, rotate and delete them; editable notes; notebook tabs.
Motion tokens: default duration 260ms, easing cubic-bezier(.3,1.3,.5,1).
States: hover: piece straightens and lifts; drag: shadow grows; drop: it settles
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: free board with 8–10 pieces. Tablet: six pieces. Phone: pieces stack with small rotations; the board scrolls horizontally.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Perfectly straight lines, uniform digital shadows, geometric fonts, fluorescent colour, textureless pieces.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: An interactive collage: drag stickers and photos onto a board, rotate and delete them; editable notes; notebook tabs. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
