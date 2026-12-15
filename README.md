# hdvaguide.org

HDVA's Virginia Resource Guide for Huntington's Disease.

## How to edit

1. Edit **src/site.html**. It holds the whole site: content, styles and code.
2. Run `python3 build.py`.
3. Commit everything and push. GitHub Pages publishes it in about a minute.

`build.py` writes `index.html`, one page per section (for example `ssdi.html`, `veterans.html`),
the shared script files in `assets/`, calendar files in `cal/`, `404.html`, `sitemap.xml` and `robots.txt`.
Do not edit those generated files by hand; the next build overwrites them.

## Where things live

- Erin's picks: Google Sheet "Erin's Picks (HDVA site)" in the HDVA Google account (published "Public" tab).
- Updates signup: Google Form "HDVA Updates Signup" in the HDVA Google account.
- Visitor counts: GoatCounter, site code `hdvaguide` (https://hdvaguide.goatcounter.com).
