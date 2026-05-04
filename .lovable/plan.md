

## Add Thesis & Featured Projects Section

### Overview
Create a dedicated "Thesis & Featured Work" section on the homepage between the About and Skills sections, showcasing your B.Sc. thesis prominently with a "View My Work" button linking to the full portfolio.

---

### Part 1: Create New ThesisSection Component

**New File: `src/components/ThesisSection.tsx`**

**Design:**
- Full-width section with aerospace-themed gradient background
- Premium card featuring the thesis with glowing border effect (similar to Featured Research on Portfolio page)
- Key highlights displayed as badges

**Content Structure:**
```
HEADLINE:
"Analyzing Aero-Structural Behavior of Conventional Aircraft Wings
Through Computational Approach and Experimental Validation"

ABSTRACT:
"Aircraft wings are essential for lift generation and control during flight..."

KEY HIGHLIGHTS (badges):
- CFD Analysis
- FEA Simulation  
- Bio-Inspired Design
- Wind Tunnel Validation
- MIST B.Sc. Thesis

BUTTONS:
- "View Thesis" (links to PDF - copied to public folder)
- "View My Work" (links to /portfolio page)
```

---

### Part 2: Copy Thesis PDF to Project

**Action:** Copy the uploaded thesis PDF to `public/thesis/` folder for download/viewing

**Path:** `public/thesis/Farhan_Thesis_2025.pdf`

This allows visitors to download/view the full thesis document.

---

### Part 3: Update Index Page

**File: `src/pages/Index.tsx`**

Add the new ThesisSection between About and Skills:

```tsx
<section id="thesis">
  <ThesisSection />
</section>
```

**New order:**
1. HeroSection
2. AboutSection
3. **ThesisSection** (NEW)
4. SkillsSection
5. ProjectsSection
6. ContactSection
7. Footer

---

### Part 4: Visual Design Details

**Card Styling:**
- Dark slate background with subtle gradient overlay
- Glowing sky-blue/teal border on hover (matching Portfolio page style)
- Gradient accent line at top
- Soft shadow effects

**Typography:**
- Thesis title: Large, elegant font with tracking
- Abstract: Clean, readable with proper line-height
- Humble academic presentation

**Key Highlights Section:**
Display the methodology as small badges showing:
- Computational Fluid Dynamics
- Finite Element Analysis
- Bio-Inspired Modifications
- Experimental Validation

---

### Part 5: Update Navigation (Optional)

**File: `src/components/Navbar.tsx`**

Add "Thesis" to navigation links if desired, so users can scroll directly to this section.

---

### Summary

| Component | Description |
|-----------|-------------|
| ThesisSection.tsx | New premium section showcasing thesis |
| Thesis PDF | Copied to public/thesis/ for viewing |
| Index.tsx | Updated to include ThesisSection |
| Styling | Matches premium Portfolio aesthetic |

