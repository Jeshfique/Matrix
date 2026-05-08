---
Task ID: 1
Agent: Main Agent
Task: Fix non-functional buttons and add downloadable brochure PDF

Work Log:
- Fixed navigation scroll behavior by replacing sectionRefs (wrapper divs) with direct document.getElementById() lookups
- Changed scrollIntoView to use { behavior: "smooth", block: "start" } for more reliable scrolling
- Removed unused useRef import
- Added "Download Brochure" button in navigation (desktop + mobile), hero section, contact section, and footer
- Generated professional 4-page A4 company brochure PDF using ReportLab (183KB)
- PDF includes: Cover page, About Us + Core Values, Services (all 8), Contact info
- All download buttons link to /matrix-engineers-brochure.pdf with proper download attribute

Stage Summary:
- Navigation buttons now scroll smoothly to correct sections using getElementById
- Download Brochure PDF available at /matrix-engineers-brochure.pdf (200 OK)
- Download buttons added in 4 locations: navbar, hero, contact section, footer
- Lint passes clean, dev server compiling successfully
