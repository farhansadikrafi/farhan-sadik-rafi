## Clickable Homepage Metrics and Proof Pages

Upgrade only the homepage’s bottom metrics bar, preserving the existing hero, wing visual, typography, and theme.

### 1. Make the four metrics navigable
- Keep the current stats bar layout and styling.
- Turn each metric into an accessible clickable control with subtle theme-matched hover and focus transitions.
- Route each metric to its own dedicated detail page:
  - `/proof/certificates`
  - `/proof/papers`
  - `/proof/dbf`
  - `/proof/internships`

### 2. Build the certificates proof page
- Add a dark aerospace-themed page with a clear heading and a responsive 9-card CSS grid.
- Populate all nine certificate names and the exact verification IDs supplied.
- Connect each “View PDF Certificate” button to its matching uploaded PDF in a new tab.
- Include a prominent “Back to Home” control that returns to the homepage metrics area.

### 3. Build the remaining proof pages
- Create matching pages for Papers, DBF, and Internships.
- Each page will include its title, “Details coming soon,” and a “Back to Home” control.
- Reuse one focused page shell to keep appearance and behavior consistent.

### 4. Integrate and verify
- Register all four routes before the catch-all route.
- Preserve the user’s homepage position by linking Back to Home to the stats section.
- Verify all four metric links, all nine PDF links, the return flow, and desktop/mobile layouts.

### Technical details
- React Router will handle page navigation.
- Existing Shadcn Button components and semantic theme tokens will be used.
- Uploaded PDFs will be stored through the project asset flow and referenced from the certificate cards.
- No changes will be made outside the metrics bar, route registration, and new proof views.
