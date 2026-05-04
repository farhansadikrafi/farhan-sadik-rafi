## Add Thesis to Portfolio Page

The "View My Work" button on the landing page already links to `/portfolio`. The remaining work is to ensure the Thesis is prominently featured on that Portfolio page alongside the existing research papers and projects.

### Changes

**File: `src/pages/Portfolio.tsx`**

1. **Add a new "Featured Thesis" card at the top of the Featured Research section** (above the existing AIAA capillary evaporation paper), so the thesis is the first thing visitors see.

   Card content:
   - Badge: "B.Sc. Thesis — MIST"
   - Title: *Analyzing Aero-Structural Behavior of Conventional Aircraft Wings Through Computational Approach and Experimental Validation*
   - Abstract: the same abstract used in `ThesisSection.tsx`
   - Highlight badges: CFD Analysis, FEA Simulation, Bio-Inspired Design, Wind Tunnel Validation
   - Primary button: **View Thesis** → opens `/thesis/Farhan_Thesis_2025.pdf` in a new tab
   - Secondary button: **Download PDF** (same href, with `download` attribute)

2. **Visual treatment** — match the existing premium "Featured Research" card style (slate-900/90 background, sky/teal glowing border, gradient top accent bar, hover glow). Use a `GraduationCap` icon to differentiate it from the conference paper.

3. **Section header tweak** — rename the section description to make clear it now contains both the thesis and published papers (e.g., "Undergraduate thesis and published research contributions to the aerospace field").

4. **Smooth scroll on arrival** — add `id="featured-research"` to the Featured Research section so the landing-page button can optionally deep-link to it. Update the `View My Work` button in `src/components/ThesisSection.tsx` to navigate to `/portfolio#featured-research`, and add a small `useEffect` in `Portfolio.tsx` to scroll to the hash on mount.

### Files touched
- `src/pages/Portfolio.tsx` — add featured thesis card, hash-scroll effect, section id
- `src/components/ThesisSection.tsx` — update `View My Work` link to `/portfolio#featured-research`

No new components, no backend changes, no new dependencies.