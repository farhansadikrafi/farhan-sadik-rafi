## Add Professional Experience Section

### Overview
Create a new "Professional Experience" section on the Portfolio page, placed directly after the "Featured Research" section. It will showcase two internship cards (US-Bangla Airlines and BSCL) styled to match the existing premium dark-theme aesthetic with neon teal/sky accents.

---

### Files to Modify

**`src/pages/Portfolio.tsx`**
- Add a new `experiences` data array containing the two internships (company, role, duration, details, link, optional certificate flag).
- Insert a new `<section>` between the existing "Featured Research" section and the "Technical Projects" section.
- Import additional Lucide icons: `Briefcase`, `MapPin`, `Clock`, `Award` (already imported), `BadgeCheck`.

---

### Section Design

**Header**
- Title: "Professional Experience"
- Same centered heading style as "Featured Research" (gradient underline bar, slate-400 subtitle: "Hands-on industry exposure in aviation and space technology").

**Cards (2-column grid on `md+`, single column on mobile)**
Each card mirrors the Featured Research card styling:
- `bg-slate-900/90` with neon border:
  - US-Bangla Airlines → sky-500 accent (`border-sky-500/30`, glow `rgba(14,165,233,0.15)`)
  - BSCL → teal-500 accent (`border-teal-500/30`, glow `rgba(20,184,166,0.15)`)
- Top gradient accent strip (1.5px) matching card color
- Hover: stronger glow + border brightness, `transition-all duration-500`
- Subtle scroll entrance animation using existing `animate-fade-in` utility (Tailwind config already includes `fade-in` keyframes)

**Card Content Layout**
- Header row: `Briefcase` icon + Company name as `CardTitle`
- Meta row: gradient `Badge` with role label (e.g., "Engineering Intern"), and a `Clock` icon + "1 Month" duration
- For BSCL: additional `BadgeCheck` badge — "Certificate Obtained" (emerald accent)
- Description paragraph (slate-300, leading-relaxed)
- Footer: centered outline button "Visit Website" with `ExternalLink` icon, opens reference URL in new tab (`target="_blank" rel="noopener noreferrer"`)

---

### Data Structure (in Portfolio.tsx)

```ts
const experiences = [
  {
    company: "US-Bangla Airlines",
    role: "Undergraduate Intern",
    subRole: "Mandatory University Internship",
    duration: "1 Month",
    details: "Gained hands-on experience in aircraft maintenance and airline operations within a leading private airline in Bangladesh. Focused on practical application of aeronautical engineering principles.",
    url: "https://usbair.com/",
    accent: "sky",
    certificate: false,
  },
  {
    company: "Bangladesh Satellite Company Limited (BSCL)",
    role: "Engineering Intern",
    subRole: "Satellite Communications & Space Technology",
    duration: "1 Month",
    details: "Completed a specialized internship at the national satellite regulatory and operating body. Focused on satellite communications and space technology operations.",
    url: "https://bscl.portal.gov.bd/",
    accent: "teal",
    certificate: true,
  },
];
```

---

### Responsive & Animation Notes
- Grid: `grid md:grid-cols-2 gap-8`
- Card padding/typography matches existing Featured Research cards (`text-xl lg:text-2xl` titles, `text-sm lg:text-base` body)
- Entrance animation: apply `animate-fade-in` class on cards (already defined in `tailwind.config.ts` / `index.css`)
- Fully responsive down to mobile (320px+)

### Out of Scope
- No navbar link addition (can be added later if requested)
- No new dependencies
