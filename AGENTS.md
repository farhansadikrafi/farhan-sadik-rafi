# Project Architecture

- Keep evidence destinations under `/proof/*` and reuse `ProofPageShell`; this preserves a consistent return flow and visual system.
- Store uploaded binary portfolio assets through Lovable Assets and commit only their pointer JSON files; this keeps the source lightweight.
- Share certificate metadata through `src/lib/certificates.ts` across homepage milestones and proof pages; this prevents credential names, IDs and document links drifting apart.
- Keep homepage sections ordered as Thesis, Publications, Skills, Professional Milestones, then Contact; place Professional Milestones within the Skills navigation span to keep the page flow cohesive.
- Point homepage certification, paper, and research actions directly to the Skills, Publications, and Thesis anchors respectively; this keeps the primary evidence one click away.
- Keep the wing animation in an isolated Three.js presentation using the supplied deformation image and illustrative chordwise flow; this preserves the reference geometry and avoids inventing a CAD mesh or scientific results.
- Express active page colors through shared semantic theme tokens and scope Contact pointer input to its section, excluding links and form controls; this keeps theme changes consistent without disrupting contact actions.
- Keep About Me within the homepage's second section, use Portfolio as the single technical-project catalog, and make project actions point to available evidence or a direct inquiry when no project file exists; this reduces repetition without inventing proof.