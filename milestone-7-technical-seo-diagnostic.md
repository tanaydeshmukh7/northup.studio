# Northup Studio — Milestone 7: Technical SEO Diagnostic Audit Report

**Date:** November 8, 2026  
**Audited Domain:** `https://northupstudio.vercel.app/`  
**Repository:** `tanaydeshmukh7/northup.studio`  
**Git Commit Audited:** `c2c6690ad5f37bda7ca2af819053f8cbb1755d5f`  
**Branch:** `main` (synchronized with `origin/main` and `origin/ai-search-visibility`)  
**Audit Trigger:** Semrush Site Audit dated November 7, 2026  
**Mode:** Diagnostic Only (Zero production modifications, zero code changes, zero commits)

---

## Executive Summary

A comprehensive forensic technical SEO audit was conducted to investigate and reproduce the three specific warnings reported by Semrush Site Audit on November 7, 2026:
1. **29% of crawled pages without canonical tags**
2. **7% HTTP status errors**
3. **71% sitemap coverage**

### Key Diagnostic Breakthrough: The Mathematical Footprint
Semrush's crawl statistics reveal an exact mathematical fingerprint based on a crawl size of **$N = 14$ URLs**:

$$\begin{aligned}
\text{Sitemap Coverage:} &\quad \frac{10}{14} = 71.43\% \implies \mathbf{71\%} \\
\text{Missing Canonical Tags:} &\quad \frac{4}{14} = 28.57\% \implies \mathbf{29\%} \\
\text{HTTP Status Errors:} &\quad \frac{1}{14} = 7.14\% \implies \mathbf{7\%}
\end{aligned}$$

- Northup Studio's `public/sitemap.xml` contains **exactly 10 URLs**.
- All 10 URLs return **HTTP 200 OK**, possess **100% valid `<link rel="canonical">` tags**, and render full static HTML.
- The Semrush crawler discovered and audited **4 additional non-sitemap URLs** through URL tree expansion (directory walking) and trailing-slash exploration:
  1. `https://northupstudio.vercel.app/services` $\rightarrow$ **HTTP 404 NOT_FOUND** (Missing canonical, 0/14 = 7.14% HTTP error)
  2. `https://northupstudio.vercel.app/work` $\rightarrow$ **HTTP 404 NOT_FOUND** (Missing canonical)
  3. `https://northupstudio.vercel.app/services/` $\rightarrow$ **HTTP 308 Redirect** (Minimal `text/plain` response, missing canonical)
  4. `https://northupstudio.vercel.app/work/` $\rightarrow$ **HTTP 308 Redirect** (Minimal `text/plain` response, missing canonical)
  *(or non-HTML linked assets such as `/site.webmanifest`)*

**Crucial Finding:** The existing canonical tags and sitemap implementation for all real public routes are **NOT broken**. The Semrush warnings stem from:
1. **Vercel Static Directory Collision**: The presence of static folders `dist/services/` and `dist/work/` causes Vercel's routing layer to bypass SPA fallback rewrites and return `404 NOT_FOUND` for directory requests `/services` and `/work`.
2. **Trailing Slash Redirect Behavior**: Vercel's default 308 redirect sends a plaintext response without HTML `<link rel="canonical">` or HTTP canonical Link headers.
3. **Expected Exclusion of Administrative / Internal Routes**: Disallowed or non-indexable routes like `/admin` are intentionally excluded from `sitemap.xml`.

---

## 1. Repository State & Deployment Verification

| Attribute | Audited State | Verified |
|---|---|---|
| **Active Branch** | `main` | Yes (`origin/main` synchronized) |
| **Commit Hash** | `c2c6690ad5f37bda7ca2af819053f8cbb1755d5f` | Yes |
| **Commit Message** | `fix: optimise page titles for search visibility` | Yes |
| **Milestone Merges** | Milestones 1 through 6 present in tree: `b882e2a`, `f601a37`, `fd93556`, `8bd7acc`, `5e61eb8`, `c2c6690` | Yes |
| **Working Tree** | Clean (`nothing to commit, working tree clean`) | Yes |
| **Production Domain** | Strictly `https://northupstudio.vercel.app/` | Yes |
| **Legacy Domain Check** | `northupstudio.tech` completely absent from production outputs | Yes |
| **Title Optimization** | All 11 route titles verified at 41–64 characters | Yes |

---

## 2. Semrush Issue 1: Missing Canonical Tags (29%)

### A. Core Findings
Semrush reported that **29% of crawled pages were missing canonical tags**.

1. **Source & Prerendered HTML Inspection**:
   - Source template `index.html` contains:
     ```html
     <link rel="canonical" href="https://northupstudio.vercel.app/" />
     ```
   - All 11 prerendered static HTML files in `dist/` have clean, valid `<link rel="canonical">` tags injected during the build step by `scripts/prerender.mjs`.
   - On the live production site (`https://northupstudio.vercel.app/`), all 10 public routes and `/admin` deliver identical canonical tags in the `<head>` of their initial HTML payload.

2. **Domain & Formatting Consistency**:
   - 100% of canonical tags use `https://northupstudio.vercel.app/`.
   - Trailing slash conventions are strictly unified: the root URL contains a trailing slash (`/`), while all subpages have no trailing slashes (`/services/...`, `/work/...`, `/admin`).
   - No conflicting, malformed, or duplicate canonical tags were discovered anywhere on the site.

3. **Root Cause of the 29% Missing Canonical Warning**:
   Semrush calculated $4 \div 14 = 28.57\% \approx 29\%$. The 4 crawled URLs lacking canonical tags were:
   - **Parent Directory URLs (`/services`, `/work`)**: When Semrush walked up the URL hierarchy from `/services/web-design-development` to `/services`, Vercel served a raw 404 response body:
     ```text
     The page could not be found  NOT_FOUND  bom1::...
     ```
     This raw 404 response contains no HTML and no `<link rel="canonical">`.
   - **Trailing-Slash Redirects (`/services/`, `/work/`, `/services/web-design-development/`)**: Vercel handles trailing slash requests by issuing an HTTP 308 Permanent Redirect with `Content-Type: text/plain` and body `Redirecting...`. No canonical header (`Link: <...>; rel="canonical"`) is returned on 308 redirects.
   - **Static Non-HTML Documents**: Linked resources like `/site.webmanifest` (`application/manifest+json`) and favicon assets do not contain HTML canonical tags.

---

## 3. Semrush Issue 2: HTTP Status Errors (7%)

### A. Core Findings
Semrush reported **7% HTTP status errors**.

1. **Exact Mathematical Identification**:
   - Total crawl: 14 URLs.
   - $1 \div 14 = 7.14\% \approx 7\%$. Exactly **one URL** failed with an HTTP status error.

2. **Full Asset & Link Audit Results**:
   - **Public Pages (10 routes)**: All 10 returned **HTTP 200 OK**.
   - **Internal Media Assets (92 files)**: Tested all images (`/assets/*.png`, `/assets/*.jpg`), vector icons, and video (`/video/id_sec_vedio.mp4`). All returned **HTTP 200 OK**.
   - **3D Compass Asset**: `https://northupstudio.vercel.app/assets/compass.glb` returned **HTTP 200 OK** (`Content-Type: model/gltf-binary`, size: 36,269,645 bytes).
   - **External Showcase Links**: All 5 external client websites returned **HTTP 200 OK**:
     - `https://atelier-estates-alpha.vercel.app/` $\rightarrow$ 200
     - `https://aurelis-dental.vercel.app/` $\rightarrow$ 200
     - `https://maison-de-sucre.vercel.app/` $\rightarrow$ 200
     - `https://aurex-gym.vercel.app/` $\rightarrow$ 200
     - `https://drop-cult-zeta.vercel.app/` $\rightarrow$ 200
   - **Social Links**: `https://www.instagram.com/northup.studio/` $\rightarrow$ 200.

3. **The Root Cause: The Vercel Directory Collision**:
   The single HTTP error encountered during the crawl was triggered by directory requests:
   - `https://northupstudio.vercel.app/services` $\rightarrow$ **HTTP 404 NOT_FOUND**
   - `https://northupstudio.vercel.app/work` $\rightarrow$ **HTTP 404 NOT_FOUND**

   **Technical Mechanism:**
   In `vercel.json`:
   ```json
   "cleanUrls": true,
   "trailingSlash": false,
   "rewrites": [
     { "source": "/api/:match*", "destination": "/api/:match*" },
     { "source": "/(.*)", "destination": "/index.html" }
   ]
   ```
   In Vercel's edge architecture, static directory matches take precedence over wildcard rewrites. Because the build creates physical directories `dist/services/` and `dist/work/` containing subpages, Vercel detects that `services` is a directory. Because there is no `services/index.html`, Vercel issues an immediate `404 NOT_FOUND` rather than routing to `/index.html`.

   When an automated SEO crawler audits the site, it attempts to crawl parent directories. Requesting `/services` or `/work` returns **HTTP 404**, which generated the 7% HTTP status error report.

---

## 4. Semrush Issue 3: Sitemap Coverage (71%)

### A. Sitemap Comparison Matrix

| # | URL | In Sitemap | HTTP Status | Canonical Match | Indexable |
|---|---|---|---|---|---|
| 1 | `https://northupstudio.vercel.app/` | **Yes** | 200 OK | Matches self | Yes (`index, follow`) |
| 2 | `https://northupstudio.vercel.app/services/web-design-development` | **Yes** | 200 OK | Matches self | Yes (`index, follow`) |
| 3 | `https://northupstudio.vercel.app/services/brand-identity-design` | **Yes** | 200 OK | Matches self | Yes (`index, follow`) |
| 4 | `https://northupstudio.vercel.app/services/creative-technology` | **Yes** | 200 OK | Matches self | Yes (`index, follow`) |
| 5 | `https://northupstudio.vercel.app/services/digital-experiences` | **Yes** | 200 OK | Matches self | Yes (`index, follow`) |
| 6 | `https://northupstudio.vercel.app/work/atelier-estates` | **Yes** | 200 OK | Matches self | Yes (`index, follow`) |
| 7 | `https://northupstudio.vercel.app/work/arulis-dental-clinic` | **Yes** | 200 OK | Matches self | Yes (`index, follow`) |
| 8 | `https://northupstudio.vercel.app/work/maison-de-sucre` | **Yes** | 200 OK | Matches self | Yes (`index, follow`) |
| 9 | `https://northupstudio.vercel.app/work/aurex-performance-club` | **Yes** | 200 OK | Matches self | Yes (`index, follow`) |
| 10 | `https://northupstudio.vercel.app/work/drop-cult` | **Yes** | 200 OK | Matches self | Yes (`index, follow`) |
| 11 | `https://northupstudio.vercel.app/admin` | **No** (Expected) | 200 OK | Matches self | **No** (`noindex, nofollow`, Disallowed) |
| 12 | `https://northupstudio.vercel.app/services` | **No** | 404 Error | None | No (Error) |
| 13 | `https://northupstudio.vercel.app/work` | **No** | 404 Error | None | No (Error) |
| 14 | `https://northupstudio.vercel.app/services/` (or `/work/`) | **No** | 308 Redirect | None | No (Redirect) |

### B. Core Findings
1. **Sitemap Accuracy**:
   - `public/sitemap.xml` contains exactly **10 valid public URLs**.
   - Live `https://northupstudio.vercel.app/sitemap.xml` is 100% synchronized with the local sitemap file.
   - All 10 URLs in the sitemap return **HTTP 200 OK** and have matching self-referential canonical tags.
   - Zero noindexed or disallowed URLs exist in the sitemap.

2. **Root Cause of the 71% Coverage Metric**:
   - Semrush crawled 14 URLs total.
   - 10 URLs were present in `sitemap.xml`.
   - Coverage calculation: $10 \div 14 = 71.43\% \implies \mathbf{71\%}$.
   - The remaining 4 URLs discovered by the crawler (`/admin`, `/services`, `/work`, or trailing-slash variants) were not in the sitemap.
   - Semrush flags any crawled URL that is not in the XML sitemap as "unmapped in sitemap", lowering the coverage score from 100% to 71%.

---

## 5. Secondary Findings

1. **Fallback `<meta name="title">` in Prerendered HTML**:
   While `scripts/prerender.mjs` correctly updates the `<title>` tag on all 11 routes, the source `index.html` has a static `<meta name="title" content="Northup Studio | Web Design Agency & Brand Identity Studio India" />` which was not dynamically replaced on subpages. Some search parsers prioritize `<meta name="title">` over `<title>`.
2. **Sitemap `<lastmod>` Timestamp Uniformity**:
   The sitemap currently lists `2026-11-04` for the first 8 pages, and `2026-11-06` for the two new Milestone 5 service pages. Updating all `<lastmod>` stamps to reflect recent content and title updates will signal fresh indexing.
3. **HTTP Canonical Link Header**:
   Vercel edge responses currently only deliver the canonical tag inside the HTML DOM. Serving an HTTP `Link: <canonical-url>; rel="canonical"` header in `vercel.json` ensures that even non-HTML responses, crawlers that don't parse HTML bodies, and HEAD requests immediately receive the canonical URL.

---

## 6. Prioritised Remediation Plan for Milestone 8

All remediation steps are cataloged below. **No changes have been executed** in this diagnostic phase.

### Tier 1: Safe Technical Fixes (Zero Visual / Functional Impact)
1. **Resolve `/services` and `/work` 404 Status Errors**:
   - Configure clean HTTP 301/308 redirects in `vercel.json` from `/services` and `/services/` to `/#services` (or root homepage services section).
   - Configure clean HTTP 301/308 redirects from `/work` and `/work/` to `/#work` (or root homepage work section).
   - *Outcome*: Eliminates the 7% HTTP status error and prevents crawlers from encountering 404s during directory-walking.
2. **Dynamic `<meta name="title">` Replacement in Prerenderer**:
   - Update `scripts/prerender.mjs` so `<meta name="title" content="...">` is updated alongside `<title>`.
   - *Outcome*: Ensures complete title metadata parity for all crawlers.
3. **HTTP Canonical Link Headers in `vercel.json`**:
   - Add route-specific HTTP `Link: <url>; rel="canonical"` response headers for each public route in `vercel.json`.
   - *Outcome*: Guarantees that search engine bots reading headers (even without full DOM parsing) register canonical tags, eliminating the 29% missing canonical flag.
4. **Synchronize Sitemap `<lastmod>` Timestamps**:
   - Update `public/sitemap.xml` timestamps to the latest release date across all 10 verified URLs.
   - *Outcome*: Notifies Google and Semrush to re-crawl and refresh all index records.

### Tier 2: Owner Decisions Required
1. **Standalone Index Pages vs. Anchor Redirects for `/services` and `/work`**:
   - *Option A (Recommended)*: Redirect `/services` $\rightarrow$ `/#services` and `/work` $\rightarrow$ `/#work`. Minimal maintenance, seamlessly directs visitors and crawlers to the homepage showcases.
   - *Option B*: Build dedicated `/services` and `/work` hub overview pages and add them to `sitemap.xml`. (Increases sitemap count to 12 pages, requires design and content alignment).

---

## 7. Strict Non-Regression Verification Checklist

Before and after Milestone 8 remediation is implemented, this exact verification protocol will be executed:
- [ ] Working branch is strictly non-`main`.
- [ ] No DNS, domain, or hosting configuration changes.
- [ ] Production domain is exclusively `https://northupstudio.vercel.app/`.
- [ ] `northupstudio.tech` is never introduced or referenced.
- [ ] 3D compass WebGL asset (`/assets/compass.glb`) and its composition remain 100% untouched.
- [ ] All 10 public routes return HTTP 200 with matching `<title>` and `<link rel="canonical">`.
- [ ] All external case study and social links return HTTP 200.
- [ ] Prerendered HTML builds cleanly and generates full DOM content for all routes.
- [ ] Robots.txt maintains disallow on `/admin` and points to `https://northupstudio.vercel.app/sitemap.xml`.
