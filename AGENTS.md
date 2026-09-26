# Project Architecture

- Keep evidence destinations under `/proof/*` and reuse `ProofPageShell`; this preserves a consistent return flow and visual system.
- Store uploaded binary portfolio assets through Lovable Assets and commit only their pointer JSON files; this keeps the source lightweight.