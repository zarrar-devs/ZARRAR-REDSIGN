# ZARRAR SEO and founder update

## What changed

- Set the canonical site origin to `https://zarrar.co` (non-www).
- Added canonical metadata, Open Graph/Twitter metadata and consistent `metadataBase` handling.
- Added Organization, Person, WebSite, AboutPage and Service JSON-LD.
- Added `app/sitemap.js` and `app/robots.js`.
- Added permanent redirects for retired URLs that have a relevant destination.
- Updated the founder name to **Sierrah Ashton** and the LinkedIn URL to `https://www.linkedin.com/in/sierrah-ashton-857148456/`.
- Removed the temporary stock founder images and replaced them with an initials treatment until an approved portrait is supplied.
- Hid placeholder reviews until genuine client-approved testimonials are added.
- Sitemap includes only the five current content URLs: `/`, `/about`, `/services/linkedin`, `/services/portfolio`, and `/services/outreach`.

## Canonical host / Vercel

The selected production host is `https://zarrar.co`. In the connected Vercel project, `zarrar.co` is verified and serves the site. `www.zarrar.co` is attached as a verified permanent `308` redirect to `zarrar.co`; this was verified for both the homepage and a nested service URL. Keep code canonicals, sitemap URLs and robots sitemap reference on the apex host. Do not add `www` URLs to the sitemap.

## Legacy URL migration

| Old URL | Result |
|---|---|
| `/web-development` | 308 to `/services/portfolio` |
| `/cold-email-outreach` | 308 to `/services/outreach` |
| `/lead-generation` | 308 to `/services/outreach` |
| `/social-media-management` | 308 to `/services/linkedin` |
| `/authors` | 308 to `/services/portfolio` |
| `/entrepreneurs` | 308 to `/services/portfolio` |
| `/speakers` | 308 to `/services/portfolio` |
| `/services` | 308 to `/#services` |
| `/contact` | 308 to `/#contact` |
| `/real-estate` | No forced redirect; it has no directly equivalent page and should return 404 until/unless a relevant replacement is created. |

## Before publishing

1. Confirm the public contact email. The uploaded source still contains `luna@zarrar.co` in visible contact areas because no replacement address was provided. It was deliberately not replaced with an invented address.
2. Confirm that the founder bio and public profile details accurately describe Sierrah. The About narrative was made company-centred so the old fictional first-person story is not attributed to the new founder.
3. Add an authentic founder-approved portrait later if desired; the temporary stock images have been removed.
4. Add only genuine client testimonials, with permission. The previous placeholder reviews and 5.0 display are hidden in this version.

## Deploy steps

1. Merge/copy this updated project into the repository connected to the ZARRAR Vercel project. Review the diff first so that any newer repository-only work is not overwritten.
2. Run `npm ci` and `npm run build` locally if possible.
3. Push the reviewed changes to the Vercel production branch; the connected project should build and deploy automatically.
4. After deployment, verify `https://zarrar.co/`, `/about`, all three `/services/...` URLs, `/robots.txt`, `/sitemap.xml`, and the legacy redirects.
5. In Google Search Console for `sc-domain:zarrar.co`, submit `https://zarrar.co/sitemap.xml`. Then use URL Inspection on the five sitemap URLs and request indexing for the current pages.

## Verification notes

- JavaScript/JSX syntax parsing passed for 51 files.
- `next.config.js` and `config.js` passed Node syntax checks.
- Sitemap/robots runtime output was checked; it contains the five current canonical URLs.
- A full Next.js production build could not be completed in this environment because `npm ci` timed out and `next` was not installed. Run the build after dependencies install in the deployment environment.
- The Vercel `www` to apex redirect is already live. The source changes in this archive are not deployed until they are merged/pushed to the connected repository.

## Live checks captured on 1 January 2027

- `https://zarrar.co/` returns 200.
- `https://www.zarrar.co/` returns a 308 to `https://zarrar.co/`; a nested service URL also preserves its path and query string through that redirect.
- `/robots.txt` and `/sitemap.xml` both return 200. The currently served sitemap contains the same five apex URLs listed above.
- All three new service routes return 200.
- The live homepage and About page still serve the older title/description/structured data mentioning the temporary founder identity. Those metadata and identity changes are in this archive and need the source deployment.
- Search Console's latest URL inspection at the time of review showed `/services/linkedin` as submitted and indexed (last crawl 1 January 2027 05:54 UTC). `/about`, `/services/portfolio` and `/services/outreach` were still unknown to Google.
- Search Console still reported the apex homepage as a redirect to `www` based on its 31 December 2026 crawl, while the current Vercel response now serves the apex with 200 and redirects `www` to apex. Treat that Search Console canonical result as a stale pre-change crawl; re-inspect after Google recrawls.
- The previously indexed `www` legacy URLs still appear as indexed in Search Console based on older November/December crawls. The currently live apex versions of retired paths return 404 until the included Next.js permanent redirects are deployed.
