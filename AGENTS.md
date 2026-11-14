# Project Architecture

- Keep evidence destinations under `/proof/*` and reuse `ProofPageShell`; this preserves a consistent return flow and visual system.
- Store uploaded binary portfolio assets through Lovable Assets and commit only their pointer JSON files; this keeps the source lightweight.
- Share certificate metadata and derive displayed totals from `src/lib/certificates.ts`; render the homepage credential grid only in Skills to prevent duplicate proof lists and inaccurate counts.
- Keep homepage sections ordered as Hero, About Me, Thesis, Publications, Skills, Professional Milestones, then Contact; place Professional Milestones within the Skills navigation span to keep the page flow cohesive.
- Point homepage certification, paper, and research actions directly to the Skills, Publications, and Thesis anchors respectively; this keeps the primary evidence one click away.
- Keep the wing animation in an isolated Three.js presentation using the supplied deformation image and illustrative chordwise flow; this preserves the reference geometry and avoids inventing a CAD mesh or scientific results.
- Express active page colors through shared semantic theme tokens and scope Contact pointer input to its section, excluding links and form controls; this keeps theme changes consistent without disrupting contact actions.
- Keep About Me immediately after the hero using a dedicated summary, use Portfolio as the single technical-project catalog, and make project actions point to available evidence or a direct inquiry when no project file exists; this reduces repetition without inventing proof.
- Reveal the shared header on pointer hover or keyboard focus and offer a touch reveal control; this keeps the header unobtrusive without blocking navigation on touch devices.