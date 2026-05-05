## Professionalize About, Skills & Milestones

Transform the homepage to read like a top-tier aerospace firm's portfolio: a sharper About section, a new Professional Milestones component, a redesigned Core Expertise grid, and a refined Navy + Steel Blue palette applied consistently.

---

### 1. About Me — Narrative & Visual Overhaul
**File:** `src/components/AboutSection.tsx`

- Rewrite the bio copy to position Farhan as a standard Aeronautical Engineer:
  - **Lead paragraph:** B.Sc. in Aeronautical Engineering from MIST; specialization in aero-structural analysis, CFD, and UAV systems.
  - **Second paragraph:** 3 years of rigorous international experience in the AIAA Design/Build/Fly (DBF) competition; AIAA International Conference paper on "Aero-Structural Wing Analysis"; hands-on internships at US-Bangla Airlines and BSCL.
- Replace the current circular profile image area with a sharp, rectangular framed portrait card:
  - Rounded-md (not full circle), thin 1px Steel Blue border, subtle inner gradient, no heavy drop shadows.
  - Below the portrait: a compact "Credentials" strip (degree, institution, location) with monospace-style accents.
- Remove the playful "5+ Major Projects / 3+ Years Experience" stat blocks; replace with a clean two-line metric strip:
  - `3 Yrs` AIAA DBF International · `1` Published AIAA Paper · `2` Aerospace Internships.
- Apply the new palette: Navy `#001f3f` deep backgrounds, Steel Blue `#4682B4` accents, white/slate text.

### 2. New Professional Milestones Component
**New file:** `src/components/MilestonesSection.tsx`
**Insert in:** `src/pages/Index.tsx` between `AboutSection` and `ThesisSection`.

- Vertical timeline / horizontal card row (responsive) listing four milestones:
  1. **AIAA DBF International Competition** — 3-year tenure (Team MIST representative).
  2. **AIAA International Conference** — Author & Presenter, "Aero-Structural Wing Analysis".
  3. **US-Bangla Airlines** — Maintenance Intern (Mandatory University Internship).
  4. **BSCL (Bangladesh Satellite Company Limited)** — Engineering Intern (Certificate Obtained).
- Each card: small icon (Plane / FileText / Wrench / Satellite), title, organization, duration, one-line description, optional external link.
- Style: flat cards, 1px Steel Blue border, no glow; left accent bar in Steel Blue on hover.

### 3. Core Expertise Grid Redesign
**File:** `src/components/SkillsSection.tsx`

- Replace the current 6-card skill grid with a focused 4-column grid (2x2 on tablet, 1col mobile) for the four headline competencies:
  - **Aircraft Design** (Plane icon)
  - **CFD Analysis — ANSYS** (Wind/Waves icon)
  - **FEA — Finite Element Analysis** (Boxes icon)
  - **UAV / UAS Systems** (Drone-style icon: `PlaneTakeoff`)
- Each card: large icon top-left, title, one-line description, small list of tools (e.g., ANSYS Fluent, CFX). Flat surface, 1px border, no scale-on-hover; subtle border-color shift only.
- Keep the "Engineering Specialties" badge cloud but restyle badges with Navy fill and Steel Blue border (no gradient hover).

### 4. Clean Theme Pass
**Files:** `src/components/AboutSection.tsx`, `src/components/SkillsSection.tsx`, `src/components/MilestonesSection.tsx`, plus minor token additions in `src/index.css`.

- Add CSS tokens: `--navy: 210 100% 12%` (~#001f3f), `--steel-blue: 207 44% 49%` (~#4682B4); use via Tailwind arbitrary values where needed.
- Standardize section padding (`py-24`), max width (`max-w-6xl`), heading scale, and divider style (thin 1px Steel Blue underline instead of gradient bars).
- Remove heavy `shadow-2xl` / `hover:scale-105` effects from About and Skills cards; use 1px borders + subtle border-hover color change.
- Typography: keep Montserrat (already loaded; matches the requested Poppins/Lato professional tone). No new font loads.

---

### Technical Notes
- No data model changes; copy and component additions only.
- New component follows the existing pattern (named export, Tailwind, lucide-react icons, shadcn `Card`).
- `ThesisSection` and `Portfolio.tsx` Experience cards are left intact (already cover internships in detail); the Milestones component is the homepage-level summary linking visitors to the full Portfolio page.
- No backend or route changes.

### Files Touched
| File | Change |
|---|---|
| `src/components/AboutSection.tsx` | Rewrite copy, sharp portrait frame, new metric strip, palette refresh |
| `src/components/MilestonesSection.tsx` | **New** — Professional Milestones cards |
| `src/components/SkillsSection.tsx` | 4-card focused expertise grid, flat styling |
| `src/pages/Index.tsx` | Insert `<MilestonesSection />` after About |
| `src/index.css` | Add navy + steel-blue tokens |
