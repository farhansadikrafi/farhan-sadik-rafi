## Adjust AIAA DBF Milestone Card

Roll back the separate "AIAA 2024 DBF" card and instead surface the certificate directly on the existing **AIAA DBF International Competition** card, keeping the original 4-card grid intact.

### Changes — `src/components/MilestonesSection.tsx`
1. **Remove** the recently added 5th milestone entry (`AIAA 2024 Design/Build/Fly Competition` / `Award` icon). Restore the milestones array to its original 4 items.
2. **Remove** the now-unused `Award` import from `lucide-react`.
3. On the **AIAA DBF International Competition** entry:
   - Update `org` to: `AIAA — American Institute of Aeronautics & Astronautics · Certificate Obtained`, OR
   - Add a small inline badge next to the title reading **"Certificate Obtained"** styled to match the existing Navy/Steel Blue palette (1px Steel Blue border, navy fill, `text-[10px] tracking-wider uppercase`) — mirroring the BSCL "Certificate Obtained" treatment used elsewhere.
4. Keep all other cards, typography, icons, link icon, spacing, and the flat 1px border aesthetic untouched.

### Files Touched
| File | Change |
|---|---|
| `src/components/MilestonesSection.tsx` | Remove 5th card; add "Certificate Obtained" badge to AIAA DBF card |
