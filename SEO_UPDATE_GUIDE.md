# Google Search SEO Update Acceleration Guide
**Avenor Apparel (PVT) LTD — Fast-Track Indexing & Crawl Optimization**

---

## 🎯 Why Google Search Updates Slowly (The Problem)

Googlebot does not recrawl every webpage on the web on a fixed timer. For corporate and apparel websites, Google's recrawl frequency depends on **Crawl Demand** and **Freshness Signals**:

1. **Static `<lastmod>` in Sitemaps:** If your `sitemap.xml` has an unchanged `<lastmod>` date, Googlebot checks the sitemap and skips re-fetching pages to save crawl budget.
2. **Missing RSS / Atom Feed:** Google Search Central explicitly recommends publishing an **RSS 2.0 / Atom feed** alongside your XML sitemap. Sitemaps tell Google about all pages, but RSS feeds are what Google's freshness pipeline uses to detect updates rapidly (within hours instead of weeks).
3. **Missing `dateModified` in Schema:** Without Schema.org `dateModified` on `WebPage`, Google's rich-result parsers cannot verify when page contents were edited.
4. **Client-Side SPA Render Delay (Wave 1 vs. Wave 2):** In a standard React Single Page Application (SPA), all routes initially serve the same root `index.html`. Googlebot first extracts raw HTML (Wave 1), seeing the homepage title and `<link rel="canonical" href="https://www.avenorapparel.lk/" />`. It only renders the actual subpage metadata during Wave 2 (which can take days or weeks depending on Google's Web Rendering Service queue).
5. **Stale Cache Headers:** If `index.html` or `sitemap.xml` is served without explicit revalidation headers (`Cache-Control: public, max-age=0, must-revalidate`), CDNs and intermediate caches serve old content to search engine crawlers.

---

## ⚡ What We Have Built & Automated

We have implemented a complete **6-layer freshness & crawl acceleration system**:

### 1. Build-Time Automated Freshness Generator (`scripts/generate-seo.js`)
- Integrated directly into `package.json` (`npm run build`).
- Automatically runs on every build (including Cloud Run Docker builds).
- Generates:
  - `sitemap.xml` & `sitemap-root.xml` with the exact current ISO `<lastmod>` timestamp.
  - Image sitemap extensions with high-resolution brand logos, production machinery, and gallery photos.
  - `robots.txt` referencing all sitemaps and the new RSS feed.

### 2. Googlebot Fast-Track RSS 2.0 & Atom Feeds
- **`public/feed.xml`**: Validated RSS 2.0 feed with RFC 822 publication dates (`pubDate`) and `<lastBuildDate>`.
- **`public/atom.xml`**: Atom 1.0 feed with ISO-8601 `<updated>` dates.
- Linked directly in the `<head>` of all pages:
  ```html
  <link rel="alternate" type="application/rss+xml" title="Avenor Apparel RSS Feed" href="https://www.avenorapparel.lk/feed.xml" />
  <link rel="alternate" type="application/atom+xml" title="Avenor Apparel Atom Feed" href="https://www.avenorapparel.lk/atom.xml" />
  ```
- Declared inside `robots.txt` as a sitemap entry (`Sitemap: https://www.avenorapparel.lk/feed.xml`).

### 3. Pre-Rendered Route HTML (Bypassing Wave 2 Delays)
During build, the script automatically produces dedicated HTML files for every route:
- `dist/index.html` (Homepage canonical, title, WebPage schema)
- `dist/about/index.html` (About page title, description, canonical `.../about`, About schema)
- `dist/brands/index.html` (Brands page title, description, canonical `.../brands`)
- `dist/gallery/index.html` (Gallery page title, description, canonical `.../gallery`)
- `dist/contact/index.html` (Contact page title, description, canonical `.../contact`)

When Googlebot requests `https://www.avenorapparel.lk/about`, the server instantly responds with the exact About page title, description, and canonical URL in **Wave 1 (raw HTML)**—eliminating JavaScript indexing lag!

### 4. Schema.org Freshness Signals (`dateModified`)
- Added `@type: "WebPage"` JSON-LD schema with `datePublished` and `dateModified`.
- `<meta name="revised" content="YYYY-MM-DD" />` and `<meta property="og:updated_time" />` are automatically updated on build and client-side page transitions in `SEO.tsx`.

### 5. Instant Cache Invalidation (`serve.json` & Docker)
Configured `serve.json` for the production Docker container:
- `**/*.@(html|xml|txt|json)`: `Cache-Control: public, max-age=0, must-revalidate`
- Static assets (`assets/**`): `Cache-Control: public, max-age=31536000, immutable`
This guarantees crawlers always receive the latest deployment immediately.

### 6. Instant Push Indexing (IndexNow & Ping CLI)
- Configured IndexNow verification key (`public/avenorapparel2026indexnow.txt` and `public/indexnow.json`).
- Added CLI command `npm run ping:search` (`scripts/notify-search-engines.js`) which pushes all URLs directly to the IndexNow search engine protocol (Bing, Yandex, Seznam, and indexing partners).

---

## 📋 Action Steps in Google Search Console (GSC)

To trigger Google to update your search results immediately:

### Step 1: Submit Both Sitemaps and Feeds in GSC
1. Open [Google Search Console](https://search.google.com/search-console).
2. Go to **Indexing** > **Sitemaps**.
3. Submit the following two URLs:
   - `sitemap.xml`
   - `feed.xml` *(Google explicitly treats RSS feeds as priority freshness queues)*
4. If you have previously submitted `sitemap.xml`, click on it and verify that the "Last read" date updates after you deploy.

### Step 2: Use the URL Inspection Tool to "Request Indexing"
Whenever you update important content or images:
1. Paste your URL into the top search bar in Google Search Console:
   - `https://www.avenorapparel.lk/`
2. Click **Test Live URL**.
3. Once the live test passes, click the **"Request Indexing"** button.
4. Repeat for any specific subpages modified:
   - `https://www.avenorapparel.lk/about`
   - `https://www.avenorapparel.lk/brands`
   - `https://www.avenorapparel.lk/gallery`
   - `https://www.avenorapparel.lk/contact`

> 💡 *Note: "Request Indexing" places your URL into Googlebot's highest-priority queue, typically triggering a re-crawl within minutes to a few hours.*

### Step 3: Monitor Googlebot Crawl Frequency
1. In Google Search Console, go to **Settings** > **Crawl stats** (under "Crawling").
2. Check:
   - **Total crawl requests**: Should spike when fresh feeds and sitemaps are detected.
   - **Average response time**: Faster response times (under 300ms) allow Google to allocate higher crawl capacity.

---

## 🛠 Available NPM Scripts

| Command | Description |
| :--- | :--- |
| `npm run build` | Builds the Vite application and runs `generate-seo.js` to refresh all sitemaps, feeds, timestamps, and pre-rendered route files. |
| `npm run generate:seo` | Manually regenerates `sitemap.xml`, `sitemap-root.xml`, `feed.xml`, `atom.xml`, `serve.json`, and route HTML without rebuilding React code. |
| `npm run ping:search` | Sends instant URL push notifications to the IndexNow protocol and outputs direct Google Search Console inspection links. |
