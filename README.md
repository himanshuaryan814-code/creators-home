# Creators Home

This is the complete GitHub Pages project. The 31 HTML pages, JavaScript, styles, DM Sans and illustrative images are already built. No installation, API keys or server application are required.

## Publish

1. Unzip the archive. Upload its contents to your repository so that index.html, assets and properties sit at the repository root. Keep the folders intact.
2. Commit to main. In Settings → Pages choose Deploy from a branch, main and / (root), then save.
3. Open the published address. Check properties/the-neem-court/ directly and test the film and both enquiry options on a phone.

The relative links work at a repository subpath or on your own domain. To preview locally, serve the folder over HTTP with VS Code Live Server or run `python -m http.server 8000` and open http://localhost:8000/. Opening HTML straight from disk can block JavaScript modules.

## Update the site

Use Node.js 22 or later for edits. There are no dependencies. Run `node build.mjs` from this folder after editing content or templates and commit the generated pages with your changes. The build replaces the generated HTML files. Set the SITE_URL environment variable to the full public base URL including the repository path before rebuilding for absolute social image URLs. The supplied copy uses portable relative image URLs.

- **Properties** — Edit the projects array in data.js. Prices are in lakh. Carpet areas use sq ft and plots use sq yd. Keep slugs stable and retain the same order for BHK, area and price arrays. New projects need a matching media record. The original 12 are demonstration records attributed to CH Demo Developments. Creators Home is the advisor. Check the featured comparison copy in build.mjs and app.js after changing the featured units.
- **Photography** — The media collection in data.js contains sources, captions, alternative text, crop positions, aspect ratios, order, project associations and usage status. All architecture, interiors and the hero poster are original generated illustrations. Replace the full and -sm WebP files in assets together. Use a 440 px wide thumbnail and a full landscape photo with the same crop. The owner-supplied portrait assets/tarun-singh.webp is used on Home, About and Founder & Team. Its dimensions and alt text are in the tarun-singh media record. The separate founder.webp is an office illustration for the gallery and investor guide.
- **Film** — The requested YouTube ID is yNutNcDLAt0. The player title refers to Visakhapatnam. Confirm the film is suitable before public launch. Muted playback depends on YouTube, browser settings and network access. The hero retains the poster until playing. The viewer includes a direct YouTube link. The three Instagram links are dated external links. The office uses the supplied directions link and Plus Code until a pin is verified.
- **Business information** — Edit company in data.js for phone, email, office, biography, mission and Google rating and count. The owner supplied the figures of 20+ years for Mr. Tarun Singh, 15+ years for the team and 5,000+ happy families. The Google snapshot of 5.0 from 44 reviews and the excerpts are also client-supplied. Refresh them together. Set both deliveredCount and deliveredRole only after confirmation of the number and the advisory role. The corresponding proof point is hidden until both exist.
- **Enquiries** — The contact and visit forms open an email draft to company.email in data.js. Visitors must send the message in their mail app and await confirmation. No database, automatic email or CRM is connected. To add delivery, replace form.onsubmit in app.js with a request to a configured server endpoint. Validate the inputs on the server, keep credentials off the site, preserve fields on errors, confirm receipt only after a successful response and revise the privacy page in build.mjs.
- **Design and components** — style.css contains layout, colours and responsive rules. ui.js contains shared components and the EMI formula. build.mjs defines the pages. app.js handles filters, saved projects, the viewer and other browser actions. DM Sans is included with assets/OFL.txt. Instrument Serif is loaded from Google Fonts with a system fallback.

## Checks

Run `node check.mjs` after building. Before launch, open the real URL in a phone browser to check playback and email handoff. Verify prices, imagery and brand claims with the owner before using the catalogue for active sales.
Founder credentials were supplied by the owner. Edit founderReviews, founderSales, founderYears and founderAward in data.js. The founder review count is separate from the Google listing snapshot. Refresh the rolling three-year figure as needed.
The owner supplied team-1.webp through team-4.webp. Manage order, dimensions and captions in data.js. Change the two data-period values in build.mjs to adjust the photo and review intervals in milliseconds.
