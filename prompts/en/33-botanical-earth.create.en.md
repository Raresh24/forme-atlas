# Botanical Earth — create

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Build from scratch a fully working website in the “Botanical Earth” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: Shop, Blog, Landing page, Education, Portfolio. If essential requirements are missing (project type, audience, content, the user's main action), infer them and state your assumptions explicitly before writing code. Label demo content clearly and never invent statistics, testimonials or other factual claims.

## B. Visual direction
Warm earth tones, plant illustrations and natural textures. The look of a beautifully arranged herbarium.
Defining traits: terracotta, olive, botanical illustration, natural paper, warm serif, herbarium labels.
Colour atmosphere: Earthy. Shape language: Organic. Theme: light.
Imagery direction: Fine-line botanical illustrations (SVG), natural-light photographs, paper and soil textures.
The direction must be visible on the first screen without explanation.

## C. Design system
Typography: headings — Young Serif (400), fallback Georgia, "Times New Roman", serif; body — Work Sans (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 17px, ratio 1.25 → h1 41.5px (fluid, using clamp()), h2 33.2px, h3 26.6px, h4 21.3px, body 17px, small 13.6px. Young Serif at 40–72px, Work Sans 17px; small spaced capitals for herbarium-style labels.
Palette (HEX): Background #DDE5CF · Surface #F4F5E8 · Text #26291C · Accent #3F5E2C · Accent 2 #B5532E · Muted text #59614A.
Contrast: text on background 11.4:1; text on surface 13.5:1; accent on background 5.7:1.
Pale sage-green ground, olive green, terracotta and earth brown; no neon greens.
Spacing: unit 8px (multiples); density: medium.
Shapes and borders: radius 14px; border 1px solid rgba(43,42,30,.2); shadow 0 6px 18px rgba(79,111,58,.15).
Texture: Fibrous paper, slightly irregular edges; fine-line botanical illustration.
Core components: Specimen card, Leaf divider, Label tag, Care chip, Growth slider.
CSS tokens: --bg: #DDE5CF; --surface: #F4F5E8; --text: #26291C; --accent: #3F5E2C; --accent-2: #B5532E; --muted: #59614A.
Define the tokens below as CSS variables at the start of the project and use them in every component.

## D. Layout and visual architecture
Composition: A serif title beside a large plant illustration, a row of specimen cards with labels and a care guide with filters.
Navigation: A warm bar with serif links and a small basket; sections announced by leaf dividers; a sheet menu on phones.
Grid: 8 columns with product/specimen cards; herbarium-style labels.
Arrangement: Quiet asymmetry.
Establish the information architecture, pages and flows. Suggested pages: The essential pages inferred from the requirements. Each page has its own composition within the style's language, not a repeated template.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Leaves swaying slowly (4–6s), 320ms reveals; no abrupt movement.
Signature interactions: A care guide: pick light and water and matching plants appear; a plant growth slider; specimen cards that flip.
Motion tokens: default duration 320ms, easing cubic-bezier(.3,.7,.2,1).
States: hover: leaves sway; active: deeper colour; focus: olive outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Implement each interaction completely, with all states (rest, hover, focus, active, disabled, error, loading).

## F. Responsive behaviour
Device behaviour: Desktop: illustration plus text on 8 columns. Tablet: illustration under the title. Phone: one-column specimen cards, filters in a sheet.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Build from phone up to desktop (mobile-first) and verify each breakpoint.

## G. Negative rules
Style-specific: Neon greens, techy gradients, repetitive stock illustration, geometric fonts, cold colours.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.

## H. Implementation and verification
Choose the simplest stack that covers the requirements and create the project's real files; do not deliver only a plan or a mockup. Implement complete flows (including empty, error and loading states), use real integrations where requested and label demo content. Accessibility: semantic HTML, accessible names, visible focus, at least 4.5:1 text contrast, 44px minimum touch targets, full keyboard support and prefers-reduced-motion. Performance: sized, lazy-loaded images, animation on transform and opacity, no needless JavaScript. Verification: run the project in a browser and test at 360, 375, 768, 1280 and 1920 px, then report what you actually tested and what remains untested.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A care guide: pick light and water and matching plants appear; a plant growth slider; specimen cards that flip. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
