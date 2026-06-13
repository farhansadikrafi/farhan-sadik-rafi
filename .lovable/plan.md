## Add CSWA Certificate

Integrate the uploaded CSWA (Certified SolidWorks Associate) certificate in two places, matching the existing Navy/Steel Blue aesthetic.

### 1. Save the certificate
- Copy uploaded PDF to `public/certificates/CSWA-Certificate.pdf` so it can be linked directly.

### 2. Professional Milestones section (`src/components/MilestonesSection.tsx`)
Add a new 5th milestone card (keeps the 2-column grid balanced — currently 4 cards, will become 6 if we add CSWA + keep symmetry; alternative: add 1 card for 5 total, leaving last row with one card).

Recommended: add CSWA as a new card with:
- Icon: `Award` (lucide-react)
- Title: "Certified SOLIDWORKS Associate (CSWA)"
- Org: "Dassault Systèmes · SOLIDWORKS"
- Duration: "Credential ID: C-HCNXBEU5PA"
- Description: "Professional certification validating proficiency in 3D parametric modeling, assemblies, and engineering drawings using SOLIDWORKS."
- URL: https://www.solidworks.com/certifications
- `certificate: true` (shows "Certificate Obtained" badge)
- `certificateUrl: "/certificates/CSWA-Certificate.pdf"` (shows "View Certificate" link)

### 3. Skills Section (`src/components/SkillsSection.tsx`)
Add a small "Certifications" subsection below Engineering Specialties:
- Heading "Certifications" matching the "Engineering Specialties" style
- One badge-style pill: `CSWA — Certified SOLIDWORKS Associate` with link icon, opening the same PDF in a new tab
- Same border/color tokens as existing specialty badges (`#4682B4`, `#001f3f`)

No other changes. Palette, typography, and layout aesthetic preserved.
