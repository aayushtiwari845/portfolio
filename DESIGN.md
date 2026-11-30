# Portfolio presentation

Updated 6 November 2026. Document follows a collaborative engineering canvas inspired by https://califa.github.io/swarm-site/. See SWARM-OVERHAUL.md for the reference analysis, plan and implementation rationale.

## Document composition

The homepage opens with a split hero: Aayush's introduction and real calls to action on the left, linked project nodes on the right. A strip names actual internship organisations. Experience uses ruled rows; featured projects pair summaries with visible architecture figures; other projects and capabilities form grids. Education sits in a dark technical panel. A split contact section closes the document.

A continuous 1120px frame, cool paper (#f8f9fa), black ink (#121417), muted grey, fine rules and violet accents establish the visual system. Controls and diagrams have modest radii. Large typography has tight tracking. Mobile reflows at 760px rather than scaling the desktop canvas. Dark mode uses neutral charcoal and violet.

## Construction motion

ConstructionSwarm draws coloured arrow cursors in a transparent fixed canvas. An intersection observer queues real DOM elements. Up to four desktop workers or two mobile workers trace selections, reveal headings, and show temporary guides, handles and dimension badges. Completed elements are not reconstructed. Free agents orbit a loose, roughly circular formation with three soft bulges and individual radial drift around a resting pointer. Cursor arrows are approximately 15px, 30% smaller than the original version. Movement breaks the formation into a trailing flock with damped pursuit; stopping reforms the rounded flock. The orbit stays alive while the pointer remains on the page. Without a pointer, rendering fades and sleeps after ten seconds without activity. The renderer caps pixel ratio at 1.5 and uses nine mobile or 50 desktop agents. Pointer proximity repels agents, and a swept-path impulse sends nearby cursors flying on fast passes before a damped return to formation.

Semantic server-rendered content stays available independently of the animation. Pause/play is always accessible during active Document presentation. Reduced motion, data saving, hidden tabs and Orrery disable rendering. Leaving the homepage cleans up listeners, observers, temporary masks and frames. Animation is decorative and is not a claim of live AI agents editing the site.

## Orrery and other routes

Document remains the first-visit presentation. Orrery is explicitly selected, keeps its original title block and scene, and never overlaps Document's new hero. Project and resume routes retain their existing reading surfaces. Theme preference remains persistent. The Document palette and grid are scoped to the homepage.

## Content boundaries

All project facts and links come from data/portfolio.ts. The fraud benchmark is simulated and collaborative; CivicLens is an archival utility, not a case-management system; the degree remains in progress; negative evaluation results remain visible. Project figure captions retain their exact qualifications. No invented customer claims, metrics, awards or performance evidence are introduced.

## Source map

- app/document.css: complete Document visual system and mobile layout.
- components/sections/document-hero.tsx: introduction, project map and experience strip.
- components/visuals/construction-swarm.tsx: construction scheduler and cursor animation.
- components/sections/home-sections.tsx: shared content and project figures.
- components/orrery/: optional orbital presentation.
