# Conversational UI — redesign

## A. Role and objective
Act as a senior UX/UI designer, art director and frontend developer. Completely redesign the existing project in the “Conversational UI” style. Context: project type unspecified (state it as an assumption); contexts suited to the style: SaaS, Shop, Education, Landing page. Start with an audit: framework, directory structure, routes, pages, flows, audience and content sources. Then transform the layout, navigation and appearance substantially while keeping the content, data, routes, APIs and business logic. Adapt the style to the product, not the product to the style.

## B. Visual direction
The interface is a conversation: short questions, quick replies and cards appearing in the flow. Users talk instead of filling in forms.
Defining traits: chat bubbles, quick replies, in-flow cards, typing indicator, step by step.
Colour atmosphere: Pastel. Shape language: Rounded. Theme: light.
Imagery direction: A simple round avatar, small icons in cards; no large illustrations in the flow.
The direction replaces the old look: leave no traces of the previous style in migrated components.

## C. Design system
Typography: headings — Onest (700), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; body — Onest (400), fallback system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
Scale: base 16px, ratio 1.2 → h1 33.2px (fluid, using clamp()), h2 27.6px, h3 23px, h4 19.2px, body 16px, small 13.3px. Onest 16px for messages, 700 for card titles; short messages under 120 characters.
Palette (HEX): Background #E3F3EA · Surface #FFFFFF · Text #12281F · Accent #0B7A55 · Accent 2 #F59E0B · Muted text #4F655A.
Contrast: text on background 13.5:1; text on surface 15.6:1; accent on background 4.7:1.
Very light mint ground, white bubbles for the agent, forest green for the user, amber for warnings.
Spacing: unit 8px (multiples); density: airy.
Shapes and borders: radius 20px; border 1px solid rgba(27,34,54,.08); shadow 0 2px 8px rgba(27,34,54,.08).
Texture: No textures; flat bubbles with a smaller corner toward the sender.
Core components: Bubble, Quick reply, Typing dots, Choice card, Composer.
CSS tokens: --bg: #E3F3EA; --surface: #FFFFFF; --text: #12281F; --accent: #0B7A55; --accent-2: #F59E0B; --muted: #4F655A.
Map the tokens below onto the existing ones, migrate components one by one and remove hardcoded values from them.

## D. Layout and visual architecture
Composition: A centred chat window with an agent header, alternating bubbles and, inside the flow, a choice card with three plans; a composer below.
Navigation: No classic menu: quick-action suggestions under the composer and a “start over” button; full screen on phones.
Grid: 560px conversation column, cards at 100% of the column.
Arrangement: Vertical stack.
Keep existing routes and content mapping: The essential pages inferred from the requirements. Recompose each page's layout in the style's language; navigation may change radically, but every old destination stays reachable.
Reading order and DOM order stay logical regardless of visual placement.

## E. Interactivity
Motion intensity: BALANCED. Use motion for feedback, hierarchy and state transitions; at most one continuous effect per screen, with a stop control.
Interactivity level: MEDIUM. Include the style's signature interactions in the main zones and micro-feedback on controls.
Motion language: Messages with 8px slide and 280ms fade, 1.2s “typing…” dots; auto-scroll to the end.
Signature interactions: A working flow: the bot asks, the user picks quick replies or types, plan cards appear; scrollable history; edit last answer.
Motion tokens: default duration 280ms, easing cubic-bezier(.2,.8,.2,1).
States: new message: slides in 8px; quick-reply hover: fills; focus: blue outline
For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.
Under prefers-reduced-motion or with animations switched off, replace motion with a static equivalent (colour change, outline, final position) and keep every control functional. Every hover-based interaction has a touch and keyboard equivalent; every gesture (swipe, drag) has an explicit control.
Keep existing behaviours (forms, filters, sign-in, payments) and port them into the new interaction language; add the style's motion without breaking flows.

## F. Responsive behaviour
Device behaviour: Desktop: centred 560px window with a side summary panel. Tablet: no side panel. Phone: full-screen conversation, composer pinned to the bottom.
Checkpoints: 360 / 375 px (phone), 768 px (tablet), 1280 px (desktop), 1920 px (large screen). Touch targets of at least 44px, no accidental horizontal scroll, at least 16px text on phones.
Check responsive regressions: every existing page must stay usable at every width.

## G. Negative rules
Style-specific: Long messages, a bot with no way around it, no human-contact option, animation that delays the answer.
Do not add components that dilute the style or hurt legibility; no generic stock images, visible lorem ipsum or invented data presented as real; leave no truncated text, elements that look interactive but do nothing, or accidental horizontal scrolling.
Do not keep old elements that contradict the new style and do not move business logic into visual components.

## H. Implementation and verification
Work on a separate branch. Inventory the touched files and components, migrate incrementally and run the project after each stage. Do not change APIs, data schema or business logic. Accessibility: semantic HTML, visible focus, at least 4.5:1 contrast, keyboard and prefers-reduced-motion. Performance: no load-time regressions; optimised images. Verification: compare before/after screenshots of every page at 360, 375, 768, 1280 and 1920 px, walk through the critical flows and list the regressions found and fixed.
Technology: choose the simplest solution suited to the project.
Style-specific acceptance criterion: A working flow: the bot asks, the user picks quick replies or types, plan cards appear; scrollable history; edit last answer. Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.
