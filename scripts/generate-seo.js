#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.resolve(rootDir, 'public');
const distDir = path.resolve(rootDir, 'dist');

// Determine current ISO date and RFC 822 date for freshness signals (always fresh on build)
const now = new Date();
const currentDateIso = now.toISOString().split('T')[0];
const currentDateTimeIso = now.toISOString();
const currentRfc822Date = now.toUTCString();

console.log(`[SEO Generator] Using freshness timestamp: ${currentDateIso} (${currentDateTimeIso})`);

// Define all routes, metadata, canonicals, priority, changefreq, and image associations
const routes = [
  {
    path: '/',
    url: 'https://www.avenorapparel.lk/',
    rootUrl: 'https://avenorapparel.lk/',
    title: 'Avenor Apparel (PVT) LTD — Promotional Apparel, Custom T-Shirts & Retail Collections',
    description:
      'Avenor Apparel (PVT) LTD is a premier Sri Lankan garment manufacturer specializing in promotional clothing, custom T-shirts, and ready-to-market retail fashion collections through Zevora Custom, Gemora Clothing, and Masha.Ts.',
    priority: '1.0',
    changefreq: 'weekly',
    images: [
      {
        loc: 'https://www.avenorapparel.lk/logo.png',
        title: 'Avenor Apparel Logo',
        caption: 'Official logo of Avenor Apparel (PVT) LTD — Promotional Apparel and Custom T-Shirt Manufacturer'
      },
      {
        loc: 'https://www.avenorapparel.lk/favicon-512x512.png',
        title: 'Avenor Apparel Brand Icon',
        caption: 'Official high-resolution favicon and site icon for Avenor Apparel'
      },
      {
        loc: 'https://www.avenorapparel.lk/og-image.png',
        title: 'Avenor Apparel Garment Manufacturing',
        caption: 'Quality promotional clothing, custom T-shirts, and ready-to-market fashion collections in Sri Lanka'
      },
      {
        loc: 'https://www.avenorapparel.lk/1f54e79c-3940-4b32-a10c-c43f8a67ab43.jpg',
        title: 'Avenor Apparel Production',
        caption: 'Garment manufacturing and custom apparel production'
      }
    ]
  },
  {
    path: '/about',
    url: 'https://www.avenorapparel.lk/about',
    rootUrl: 'https://avenorapparel.lk/about',
    title: 'About Us — Avenor Apparel (PVT) LTD | Garment Manufacturer Sri Lanka',
    description:
      'Learn about Avenor Apparel (PVT) LTD: our garment manufacturing facilities, quality cotton yarns, Italian printing inks, strict QC, and leadership team in Wadduwa, Sri Lanka.',
    priority: '0.8',
    changefreq: 'weekly',
    images: [
      {
        loc: 'https://www.avenorapparel.lk/logo.png',
        title: 'Avenor Apparel Logo',
        caption: 'Avenor Apparel (PVT) LTD Wadduwa Sri Lanka'
      },
      {
        loc: 'https://www.avenorapparel.lk/0a29e336-0062-4446-8ebe-29205bfacc2f.jpg',
        title: 'Avenor Apparel Facility and Warehouse',
        caption: 'State-of-the-art apparel manufacturing facility in Wadduwa, Sri Lanka'
      }
    ]
  },
  {
    path: '/brands',
    url: 'https://www.avenorapparel.lk/brands',
    rootUrl: 'https://avenorapparel.lk/brands',
    title: 'Our Brands — Zevora Custom, Gemora Clothing & Masha.Ts | Avenor Apparel',
    description:
      'Explore our three specialized apparel brands: Zevora Custom for premium promotional T-shirts, Masha.Ts for high-volume budget campaigns, and Gemora Clothing for retail fashion collections.',
    priority: '0.8',
    changefreq: 'weekly',
    images: [
      {
        loc: 'https://www.avenorapparel.lk/logo.png',
        title: 'Avenor Apparel Corporate Logo',
        caption: 'Parent brand of Zevora Custom, Gemora Clothing, and Masha.Ts'
      },
      {
        loc: 'https://www.avenorapparel.lk/logo1.png',
        title: 'Zevora Custom Brand Logo',
        caption: 'Zevora Custom — Premium promotional and custom-made T-shirts'
      },
      {
        loc: 'https://www.avenorapparel.lk/2e0ffc32-51b2-436d-8824-59678a3e4241.jpg',
        title: 'Zevora Custom T-Shirts',
        caption: 'Custom printed and embroidered T-shirts for businesses and organisations'
      },
      {
        loc: 'https://www.avenorapparel.lk/930d3ba2-7f62-4dfe-adb9-3f3676bf3931.jpg',
        title: 'Masha.Ts Affordable Custom Apparel',
        caption: 'Budget-friendly promotional apparel and custom T-shirts'
      },
      {
        loc: 'https://www.avenorapparel.lk/2dabacb4-8073-4bfb-a938-16d387d71b92.jpg',
        title: 'Gemora Clothing Retail Collections',
        caption: 'Ready-to-market fashion collections and supply for retail shops and boutiques'
      }
    ]
  },
  {
    path: '/gallery',
    url: 'https://www.avenorapparel.lk/gallery',
    rootUrl: 'https://avenorapparel.lk/gallery',
    title: 'Production Gallery — Finished Garments & Factory Floor | Avenor Apparel',
    description:
      'View real production runs, screen printing samples, embroidery work, and finished custom T-shirts crafted at our Sri Lankan apparel manufacturing facility.',
    priority: '0.8',
    changefreq: 'weekly',
    images: [
      {
        loc: 'https://www.avenorapparel.lk/377cafd1-033f-4ebd-baaf-75795e2048c2.jpg',
        title: 'Screen Printing Operations',
        caption: 'Precision screen printing with premium Italian inks at Avenor Apparel'
      },
      {
        loc: 'https://www.avenorapparel.lk/9d516f53-c3cd-452e-88c5-ee40254b2abe.jpg',
        title: 'Garment Stitching Lines',
        caption: 'Dedicated stitching and assembly lines for high quality apparel'
      },
      {
        loc: 'https://www.avenorapparel.lk/64cc799a-fa42-424f-8043-1bba3b1ebf41.jpg',
        title: 'Embroidery Unit',
        caption: 'Precision computerized embroidery for logos and custom designs'
      },
      {
        loc: 'https://www.avenorapparel.lk/204a47f0-c4db-4e7b-8df8-1db40950746a.jpg',
        title: 'Custom Teamwear and Uniforms',
        caption: 'Tailored sports, school and corporate teamwear collections'
      },
      {
        loc: 'https://www.avenorapparel.lk/b0c13436-b378-4897-8a29-69bfd33c9e12.jpg',
        title: 'Finishing and Packaging',
        caption: 'Comprehensive quality control and retail packaging'
      }
    ]
  },
  {
    path: '/contact',
    url: 'https://www.avenorapparel.lk/contact',
    rootUrl: 'https://avenorapparel.lk/contact',
    title: 'Contact Us — Request a Custom Apparel Quote | Avenor Apparel (PVT) LTD',
    description:
      'Get in touch with Avenor Apparel for custom T-shirt manufacturing quotes, promotional orders, and retail wholesale inquiries. Response within 1 business day.',
    priority: '0.7',
    changefreq: 'weekly',
    images: [
      {
        loc: 'https://www.avenorapparel.lk/logo.png',
        title: 'Avenor Apparel Contact and Quote Inquiries',
        caption: 'Contact Avenor Apparel (PVT) LTD for custom manufacturing quotes'
      }
    ]
  }
];

function escapeXml(unsafe) {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '&':
        return '&amp;';
      case '\'':
        return '&apos;';
      case '"':
        return '&quot;';
    }
  });
}

// 1. Build sitemap.xml
function generateSitemap(isRootDomain = false) {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
  xml += `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"\n`;
  xml += `        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n`;
  xml += `        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9\n`;
  xml += `        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd\n`;
  xml += `        http://www.google.com/schemas/sitemap-image/1.1\n`;
  xml += `        http://www.google.com/schemas/sitemap-image/1.1/sitemap-image.xsd">\n\n`;

  for (const r of routes) {
    const loc = isRootDomain ? r.rootUrl : r.url;
    xml += `  <!-- ${r.path === '/' ? 'Home Page / Main Page' : r.path.slice(1).toUpperCase() + ' Page'} -->\n`;
    xml += `  <url>\n`;
    xml += `    <loc>${loc}</loc>\n`;
    xml += `    <lastmod>${currentDateIso}</lastmod>\n`;
    xml += `    <changefreq>${r.changefreq}</changefreq>\n`;
    xml += `    <priority>${r.priority}</priority>\n`;

    if (r.images && r.images.length > 0) {
      for (const img of r.images) {
        xml += `    <image:image>\n`;
        xml += `      <image:loc>${escapeXml(img.loc)}</image:loc>\n`;
        xml += `      <image:title>${escapeXml(img.title)}</image:title>\n`;
        xml += `      <image:caption>${escapeXml(img.caption)}</image:caption>\n`;
        xml += `    </image:image>\n`;
      }
    }

    xml += `  </url>\n\n`;
  }

  xml += `</urlset>\n`;
  return xml;
}

// 2. Build RSS 2.0 feed (Googlebot uses RSS feeds for rapid discovery and fresh indexation)
function generateRssFeed() {
  let rss = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  rss += `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n`;
  rss += `  <channel>\n`;
  rss += `    <title>Avenor Apparel (PVT) LTD — Latest Updates & Collections</title>\n`;
  rss += `    <link>https://www.avenorapparel.lk/</link>\n`;
  rss += `    <description>Premier Sri Lankan garment manufacturer specializing in promotional clothing, custom T-shirts, and ready-to-market fashion collections.</description>\n`;
  rss += `    <language>en-us</language>\n`;
  rss += `    <lastBuildDate>${currentRfc822Date}</lastBuildDate>\n`;
  rss += `    <atom:link href="https://www.avenorapparel.lk/feed.xml" rel="self" type="application/rss+xml" />\n\n`;

  for (const r of routes) {
    rss += `    <item>\n`;
    rss += `      <title>${escapeXml(r.title)}</title>\n`;
    rss += `      <link>${r.url}</link>\n`;
    rss += `      <guid isPermaLink="true">${r.url}</guid>\n`;
    rss += `      <pubDate>${currentRfc822Date}</pubDate>\n`;
    rss += `      <description>${escapeXml(r.description)}</description>\n`;
    rss += `    </item>\n`;
  }

  rss += `  </channel>\n`;
  rss += `</rss>\n`;
  return rss;
}

// 3. Build Atom 1.0 feed
function generateAtomFeed() {
  let atom = `<?xml version="1.0" encoding="utf-8"?>\n`;
  atom += `<feed xmlns="http://www.w3.org/2005/Atom">\n`;
  atom += `  <title>Avenor Apparel (PVT) LTD</title>\n`;
  atom += `  <subtitle>Premier Sri Lankan garment manufacturer for promotional apparel, custom T-shirts and retail collections</subtitle>\n`;
  atom += `  <link href="https://www.avenorapparel.lk/" />\n`;
  atom += `  <link href="https://www.avenorapparel.lk/atom.xml" rel="self" />\n`;
  atom += `  <id>https://www.avenorapparel.lk/</id>\n`;
  atom += `  <updated>${currentDateTimeIso}</updated>\n\n`;

  for (const r of routes) {
    atom += `  <entry>\n`;
    atom += `    <title>${escapeXml(r.title)}</title>\n`;
    atom += `    <link href="${r.url}" />\n`;
    atom += `    <id>${r.url}</id>\n`;
    atom += `    <updated>${currentDateTimeIso}</updated>\n`;
    atom += `    <summary>${escapeXml(r.description)}</summary>\n`;
    atom += `  </entry>\n`;
  }

  atom += `</feed>\n`;
  return atom;
}

// 4. Generate serve.json for Docker / Cloud Run Cache-Control headers
function generateServeConfig() {
  return JSON.stringify(
    {
      cleanUrls: true,
      headers: [
        {
          source: '**/*.@(html|xml|txt|json)',
          headers: [
            {
              key: 'Cache-Control',
              value: 'public, max-age=0, must-revalidate'
            },
            {
              key: 'X-Robots-Tag',
              value: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
            }
          ]
        },
        {
          source: 'assets/**',
          headers: [
            {
              key: 'Cache-Control',
              value: 'public, max-age=31536000, immutable'
            }
          ]
        },
        {
          source: '**/*.@(jpg|jpeg|png|webp|svg|ico)',
          headers: [
            {
              key: 'Cache-Control',
              value: 'public, max-age=2592000, stale-while-revalidate=86400'
            }
          ]
        }
      ]
    },
    null,
    2
  );
}

// 5. Generate IndexNow configuration
function generateIndexNowConfig() {
  return JSON.stringify(
    {
      host: 'www.avenorapparel.lk',
      key: 'avenorapparel2026indexnow',
      keyLocation: 'https://www.avenorapparel.lk/avenorapparel2026indexnow.txt',
      urlList: routes.map((r) => r.url)
    },
    null,
    2
  );
}

// Helper to write to both public and dist if dist exists
function writeToTargets(filename, content) {
  const publicPath = path.resolve(publicDir, filename);
  fs.writeFileSync(publicPath, content, 'utf-8');
  console.log(`[SEO Generator] Created public/${filename}`);

  if (fs.existsSync(distDir)) {
    const distPath = path.resolve(distDir, filename);
    fs.writeFileSync(distPath, content, 'utf-8');
    console.log(`[SEO Generator] Created dist/${filename}`);
  }
}

// Execute Generation
const sitemapWww = generateSitemap(false);
writeToTargets('sitemap.xml', sitemapWww);

const sitemapRoot = generateSitemap(true);
writeToTargets('sitemap-root.xml', sitemapRoot);

const rssFeed = generateRssFeed();
writeToTargets('feed.xml', rssFeed);

const atomFeed = generateAtomFeed();
writeToTargets('atom.xml', atomFeed);

const serveConfig = generateServeConfig();
writeToTargets('serve.json', serveConfig);

const indexNowConfig = generateIndexNowConfig();
writeToTargets('indexnow.json', indexNowConfig);
writeToTargets('avenorapparel2026indexnow.txt', 'avenorapparel2026indexnow');

// Ensure robots.txt references the new RSS feed
const robotsPath = path.resolve(publicDir, 'robots.txt');
if (fs.existsSync(robotsPath)) {
  let robotsContent = fs.readFileSync(robotsPath, 'utf-8');
  if (!robotsContent.includes('feed.xml')) {
    robotsContent = robotsContent.trim() + `\nSitemap: https://www.avenorapparel.lk/feed.xml\n`;
    fs.writeFileSync(robotsPath, robotsContent, 'utf-8');
    console.log(`[SEO Generator] Updated public/robots.txt with RSS feed sitemap`);
  }
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.resolve(distDir, 'robots.txt'), robotsContent, 'utf-8');
  }

  // Also sync robot.txt if present
  const robotSinglePath = path.resolve(publicDir, 'robot.txt');
  if (fs.existsSync(robotSinglePath)) {
    fs.writeFileSync(robotSinglePath, robotsContent, 'utf-8');
    if (fs.existsSync(distDir)) {
      fs.writeFileSync(path.resolve(distDir, 'robot.txt'), robotsContent, 'utf-8');
    }
  }
}

// 6. Generate Pre-rendered Route HTML files in dist/
// This ensures Googlebot receives exact page-level titles, canonicals, descriptions,
// and structured data on Wave 1 (raw HTML fetch) without waiting for client-side JS rendering!
if (fs.existsSync(distDir)) {
  const distIndexPath = path.resolve(distDir, 'index.html');
  if (fs.existsSync(distIndexPath)) {
    let baseHtml = fs.readFileSync(distIndexPath, 'utf-8');

    // Ensure RSS links exist in baseHtml
    const rssLinkTags = `  <!-- RSS & Atom Feeds for Rapid Googlebot Indexation -->\n  <link rel="alternate" type="application/rss+xml" title="Avenor Apparel RSS Feed" href="https://www.avenorapparel.lk/feed.xml" />\n  <link rel="alternate" type="application/atom+xml" title="Avenor Apparel Atom Feed" href="https://www.avenorapparel.lk/atom.xml" />\n  <meta name="revised" content="${currentDateIso}" />\n`;
    if (!baseHtml.includes('application/rss+xml')) {
      baseHtml = baseHtml.replace('</head>', `${rssLinkTags}</head>`);
    }

    // Update root index.html with fresh dateModified in structured data
    let rootHtml = baseHtml;
    rootHtml = rootHtml.replace(/"dateModified":\s*"[^"]*"/g, `"dateModified": "${currentDateTimeIso}"`);
    fs.writeFileSync(distIndexPath, rootHtml, 'utf-8');
    console.log(`[SEO Generator] Injected freshness into dist/index.html`);

    // For each sub-route, create dist/<route>/index.html
    for (const r of routes) {
      if (r.path === '/') continue;

      const routeDir = path.resolve(distDir, r.path.replace(/^\//, ''));
      if (!fs.existsSync(routeDir)) {
        fs.mkdirSync(routeDir, { recursive: true });
      }

      let routeHtml = baseHtml;

      // Replace title
      routeHtml = routeHtml.replace(
        /<title>.*?<\/title>/s,
        `<title>${r.title}</title>`
      );
      routeHtml = routeHtml.replace(
        /<meta\s+name="title"\s+content=".*?"\s*\/?>/i,
        `<meta name="title" content="${escapeXml(r.title)}" />`
      );

      // Replace description
      routeHtml = routeHtml.replace(
        /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
        `<meta name="description" content="${escapeXml(r.description)}" />`
      );

      // Replace canonical
      routeHtml = routeHtml.replace(
        /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i,
        `<link rel="canonical" href="${r.url}" />`
      );

      // Replace Open Graph
      routeHtml = routeHtml.replace(
        /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
        `<meta property="og:title" content="${escapeXml(r.title)}" />`
      );
      routeHtml = routeHtml.replace(
        /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
        `<meta property="og:description" content="${escapeXml(r.description)}" />`
      );
      routeHtml = routeHtml.replace(
        /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
        `<meta property="og:url" content="${r.url}" />`
      );

      // Replace Twitter
      routeHtml = routeHtml.replace(
        /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i,
        `<meta name="twitter:title" content="${escapeXml(r.title)}" />`
      );
      routeHtml = routeHtml.replace(
        /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i,
        `<meta name="twitter:description" content="${escapeXml(r.description)}" />`
      );

      // Add WebPage schema with dateModified
      const webpageSchema = `\n  <!-- Google Structured Data: WebPage Schema with Freshness -->\n  <script type="application/ld+json">\n  {\n    "@context": "https://schema.org",\n    "@type": "WebPage",\n    "@id": "${r.url}#webpage",\n    "url": "${r.url}",\n    "name": "${escapeXml(r.title)}",\n    "description": "${escapeXml(r.description)}",\n    "isPartOf": {\n      "@id": "https://www.avenorapparel.lk/#website"\n    },\n    "datePublished": "2024-01-01T00:00:00+05:30",\n    "dateModified": "${currentDateTimeIso}",\n    "inLanguage": "en"\n  }\n  </script>\n`;

      routeHtml = routeHtml.replace('</head>', `${webpageSchema}</head>`);

      fs.writeFileSync(path.resolve(routeDir, 'index.html'), routeHtml, 'utf-8');
      console.log(`[SEO Generator] Generated pre-rendered route HTML: dist${r.path}/index.html`);
    }
  }
}

console.log('[SEO Generator] All SEO freshness assets generated successfully!');
