# Swarm reference analysis and implementation

Reference: https://califa.github.io/swarm-site/
Inspected live in the browser and via its public HTML, CSS and compiled JavaScript. Analysis concerns observed behaviour and source, not claims about the underlying product.

## What defines the reference

The reference is a simulated collaborative design canvas. It begins with coloured arrow cursors around a small mark. Scrolling or disturbing that flock starts a dependency-based work scheduler. Cursor workers draw lines and rectangles, type text, move guides, resize headings, duplicate components, and edit the copies. Temporary blue selection rectangles, square handles, dimension badges, red alignment guides and dark rulers show the construction. Completed elements remain in place. Once all work is assigned and completed, workers return to a pointer-following flock.

This is materially different from a small decorative particle trail. Its motion has a relationship to the page structure: workers move between real element locations and visibly perform jobs.

The source defines a 1280px design canvas with a 1120px inner frame and 80px outside margins. It uses near-white #F8F9FA, ink #121417, muted #62666D, rules #D7DADE, white panels and violet #4C5BD4. Thin continuous horizontal and vertical lines establish the layout. The hero is split into copy and a task graph; a narrow identity strip follows. Feature grids, a dark code panel, statistics, process, pricing and a final CTA continue the same geometry. Inter carries the text; JetBrains Mono carries code and metadata. Source headline styles are 64px/1.02 at weight 600 with negative tracking, and section titles are 40px/1.08. Corners are modest and mostly limited to controls and diagrams.

The reference is mostly positioned text/divs, including apparent buttons. It has no actual anchor links in the inspected DOM. Its whole canvas scales down on phones instead of reflowing. Those implementation choices do not suit a readable, navigable portfolio.

## Implementation plan and decisions

1. Replace Document's warm floating cards and giant wireframe motifs with the reference's cool monochrome, ruled canvas, restrained violet and black primary actions.
2. Build a split hero and project-routing diagram from Aayush's real content. Diagram nodes link to existing case studies. Replace the fictitious company strip with actual internship organisations and location.
3. Add an original canvas renderer with coloured arrow agents, section construction tasks, progressive perimeter drawing, guides, selection handles, measurements and pointer flocking. Real content remains semantic server-rendered HTML. No reference source code is executed or imported.
4. Recompose experience as ruled rows, featured projects as copy-and-diagram columns, other projects and capabilities as grids, education as a dark technical panel, and contact as a split closing section.
5. Keep the separate Orrery, data source and evidence qualifications. Use true mobile reflow. Add pause/play, reduced-motion and save-data gates, hidden-tab cancellation, capped resolution and inactivity sleep. Verify desktop/mobile themes, disclosures, anchors, links and view transitions.

## Intentional adaptations

No fake pricing, clients, uptime or product statistics. No blank page waiting for a visitor to discover the trigger. Essential content remains available without animation. Construction is an effect over the portfolio, not an assertion that live AI agents are editing the site. Motion is bounded per section and can be paused; rendering without a pointer sleeps after ten seconds. A resting pointer keeps a rotating triangular cursor orbit alive; movement breaks formation into an inertial chase. Mobile uses fewer cursor agents and stacks the columns instead of shrinking desktop typography.

## Implementation map

- components/sections/document-hero.tsx: Document opening, connected project links and internship strip.
- components/visuals/construction-swarm.tsx: lifecycle, task scheduler, selection overlays and cursor flock.
- app/document.css: scoped Document palette, grid, responsive behaviour and motion control.
- components/sections/home-sections.tsx: visible project architecture figures with existing factual captions.
- app/page.tsx: Document and Orrery presentation composition.
