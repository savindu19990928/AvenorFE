import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface PageMetadata {
  title: string;
  description: string;
}

const defaultBaseUrl = 'https://www.avenorapparel.lk';

function getActiveBaseUrl(): string {
  if (typeof window !== 'undefined' && window.location) {
    const host = window.location.hostname.toLowerCase();
    if (host === 'avenorapparel.lk') {
      return 'https://avenorapparel.lk';
    }
    if (host === 'www.avenorapparel.lk') {
      return 'https://www.avenorapparel.lk';
    }
    if (window.location.origin && !window.location.origin.includes('localhost') && !window.location.origin.includes('127.0.0.1')) {
      return window.location.origin;
    }
  }
  return defaultBaseUrl;
}

const pageMetadataMap: Record<string, PageMetadata> = {
  '/': {
    title: 'Avenor Apparel (PVT) LTD — Promotional Apparel, Custom T-Shirts & Retail Collections',
    description:
      'Avenor Apparel (PVT) LTD is a premier Sri Lankan garment manufacturer specializing in promotional clothing, custom T-shirts, and ready-to-market retail fashion collections through Zevora Custom, Gemora Clothing, and Masha.Ts.'
  },
  '/about': {
    title: 'About Us — Avenor Apparel (PVT) LTD | Garment Manufacturer Sri Lanka',
    description:
      'Learn about Avenor Apparel (PVT) LTD: our garment manufacturing facilities, quality cotton yarns, Italian printing inks, strict QC, and leadership team in Wadduwa, Sri Lanka.'
  },
  '/brands': {
    title: 'Our Brands — Zevora Custom, Gemora Clothing & Masha.Ts | Avenor Apparel',
    description:
      'Explore our three specialized apparel brands: Zevora Custom for premium promotional T-shirts, Masha.Ts for high-volume budget campaigns, and Gemora Clothing for retail fashion collections.'
  },
  '/gallery': {
    title: 'Production Gallery — Finished Garments & Factory Floor | Avenor Apparel',
    description:
      'View real production runs, screen printing samples, embroidery work, and finished custom T-shirts crafted at our Sri Lankan apparel manufacturing facility.'
  },
  '/contact': {
    title: 'Contact Us — Request a Custom Apparel Quote | Avenor Apparel (PVT) LTD',
    description:
      'Get in touch with Avenor Apparel for custom T-shirt manufacturing quotes, promotional orders, and retail wholesale inquiries. Response within 1 business day.'
  }
};

function updateMeta(attr: 'name' | 'property' | 'itemprop', attrValue: string, content: string) {
  let element = document.querySelector(`meta[${attr}="${attrValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function updateCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const baseUrl = getActiveBaseUrl();
    const canonical = pathname === '/' ? `${baseUrl}/` : `${baseUrl}${pathname}`;

    const meta = pageMetadataMap[pathname] || {
      title: 'Avenor Apparel (PVT) LTD — Promotional Apparel & Custom Clothing',
      description:
        'Avenor Apparel (PVT) LTD — Sri Lankan apparel manufacturing for promotional clothing, custom T-shirts and retail collections.'
    };

    // Update document title
    document.title = meta.title;

    // Update Primary Meta
    updateMeta('name', 'title', meta.title);
    updateMeta('name', 'description', meta.description);

    // Update Canonical to active domain (with or without www)
    updateCanonical(canonical);

    // Update Open Graph
    updateMeta('property', 'og:title', meta.title);
    updateMeta('property', 'og:description', meta.description);
    updateMeta('property', 'og:url', canonical);
    updateMeta('property', 'og:image', `${baseUrl}/og-image.png`);
    updateMeta('property', 'og:image:secure_url', `${baseUrl}/og-image.png`);
    updateMeta('property', 'og:logo', `${baseUrl}/favicon-512x512.png`);

    // Update Brand / Logo Microdata signals (#071430 Background Badge)
    updateMeta('itemprop', 'logo', `${baseUrl}/favicon-512x512.png`);
    updateMeta('itemprop', 'image', `${baseUrl}/favicon-512x512.png`);

    // Update Twitter Cards
    updateMeta('name', 'twitter:title', meta.title);
    updateMeta('name', 'twitter:description', meta.description);
    updateMeta('name', 'twitter:image', `${baseUrl}/og-image.png`);

    // Update Freshness Signals for Crawlers
    const todayIso = new Date().toISOString().split('T')[0];
    const nowIso = new Date().toISOString();
    updateMeta('name', 'revised', todayIso);
    updateMeta('property', 'og:updated_time', nowIso);

    // Update WebPage JSON-LD Schema dateModified
    try {
      const scripts = document.querySelectorAll('script[type="application/ld+json"]');
      scripts.forEach((script) => {
        if (script.textContent && script.textContent.includes('"WebPage"')) {
          const data = JSON.parse(script.textContent);
          if (data['@type'] === 'WebPage') {
            data.url = canonical;
            data.name = meta.title;
            data.description = meta.description;
            data.dateModified = nowIso;
            script.textContent = JSON.stringify(data, null, 2);
          }
        }
      });
    } catch {
      // Ignore JSON parse errors if any
    }
  }, [pathname]);

  return null;
}
