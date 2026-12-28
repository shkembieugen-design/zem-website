ZEM WEBSITE · READY FOR VERCEL (via GitHub)
===========================================

ROUTES
  /                          Home (hero, services, plans, work, process, contact)
  /#services /#plans /#work /#process /#contact     Home sections (open as separate views)
  /ready-made-websites       Ready-made websites catalogue
  /demos/solo  /demos/studio  /demos/table  /demos/atelier
  /demos/barber  /demos/clinic  /demos/estate  /demos/haven
  /ready-sites               (old address) redirects to /ready-made-websites
  anything else              404 page (404.html)

FILES
  index.html, ready-made-websites.html, 404.html, robots.txt, vercel.json
  assets/css/   index.css, ready-made-websites.css, demo-*.css
  assets/js/    index.js, ready-made-websites.js, demo-*.js, boot.js
  assets/img/   zem-logo.svg (original logo), favicon.svg, apple-touch-icon.png, og-image.jpg
  demos/*.html  the 8 demo websites      demos/previews/*.jpg  their preview photos

HOW TO UPDATE GITHUB (so Vercel redeploys)
  1. In your repository, delete the old files (the single "ZEM — Homepage (4).html" and the .zip).
  2. Unzip this package. Open the folder and select EVERYTHING inside it
     (index.html, ready-made-websites.html, 404.html, robots.txt, vercel.json, README.txt, assets, demos).
  3. Add file → Upload files → drag them all in → Commit changes.
     index.html must be at the repository root (not inside a sub-folder).
  4. Vercel settings: Framework Preset = Other, Build Command = empty, Output Directory = empty.
     Vercel redeploys automatically after the commit.

NOTES
  - vercel.json turns on clean URLs (/ready-made-websites instead of /ready-made-websites.html)
    and redirects the old /ready-sites address.
  - All internal links start with "/" so they work from any page on the deployed site.
    (Opening index.html by double-click from a folder will NOT follow these links; use the Vercel address.)
  - Settings to fill in:  assets/js/index.js  → const EMAIL, const WA, const MAIL, const PAY
                          prices: index.html (plans) and assets/js/ready-made-websites.js (list S)
