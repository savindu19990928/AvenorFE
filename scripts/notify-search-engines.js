#!/usr/bin/env node
import https from 'https';
import { Buffer } from 'buffer';

const host = 'www.avenorapparel.lk';
const key = 'avenorapparel2026indexnow';
const keyLocation = `https://${host}/${key}.txt`;

const urls = [
  `https://${host}/`,
  `https://${host}/about`,
  `https://${host}/brands`,
  `https://${host}/gallery`,
  `https://${host}/contact`
];

console.log('=================================================================');
console.log('🚀 Avenor Apparel Search Engine Ping & Indexing Accelerator');
console.log('=================================================================\n');

// 1. Send IndexNow notification (instant indexing for Bing, Yandex, Seznam, Naver, and indexing networks)
const payload = JSON.stringify({
  host,
  key,
  keyLocation,
  urlList: urls
});

const reqOptions = {
  hostname: 'api.indexnow.org',
  port: 443,
  path: '/indexnow',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload)
  }
};

console.log('📡 1. Pinging IndexNow API (Bing / Yandex / Partners)...');
const req = https.request(reqOptions, (res) => {
  console.log(`   Response Code: ${res.statusCode} ${res.statusMessage || ''}`);
  if (res.statusCode === 200 || res.statusCode === 202) {
    console.log('   ✅ IndexNow successfully received the URL update list!');
  } else {
    console.log(`   ℹ️ Note: IndexNow returned status ${res.statusCode}.`);
  }
});

req.on('error', (err) => {
  console.log(`   ⚠️ IndexNow ping notice: ${err.message} (Will succeed once live on production domain)`);
});

req.write(payload);
req.end();

// 2. Google Search Console & Direct Actions
console.log('\n🔍 2. Google Search Console - Direct Fast-Track Actions:');
console.log('   Googlebot checks Sitemaps and RSS Feeds. To force Google to recrawl IMMEDIATELY:');
console.log('');
console.log('   A) Submit Feeds in Google Search Console:');
console.log('      👉 https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fwww.avenorapparel.lk%2F');
console.log('      - Add Sitemap: sitemap.xml');
console.log('      - Add RSS Feed: feed.xml (Google uses RSS feeds for priority recrawls!)');
console.log('');
console.log('   B) Fast-track individual pages with URL Inspection ("Request Indexing"):');
for (const u of urls) {
  const inspectUrl = `https://search.google.com/search-console/inspect?resource_id=https%3A%2F%2Fwww.avenorapparel.lk%2F&id=${encodeURIComponent(u)}`;
  console.log(`      - ${u}:`);
  console.log(`        👉 ${inspectUrl}`);
}
console.log('');
console.log('=================================================================');
