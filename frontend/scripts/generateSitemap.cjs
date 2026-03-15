const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://ezhuthidu.com';

const staticRoutes = [
  '/',
  '/practice',
  '/test',
  '/tournament',
  '/leaderboard',
  '/about',
  '/keyboard-layout',
  '/privacy-policy',
  '/terms-and-conditions',
  '/contact'
];

const generateSitemap = () => {
  const lastmod = new Date().toISOString().split('T')[0];
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  // Add static routes
  staticRoutes.forEach(route => {
    xml += `  <url>\n    <loc>${BASE_URL}${route}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${route === '/' ? 'daily' : 'weekly'}</changefreq>\n    <priority>${route === '/' ? '1.0' : '0.8'}</priority>\n  </url>\n`;
  });

  xml += '</urlset>';

  const outputPath = path.join(__dirname, '../public/sitemap.xml');
  fs.writeFileSync(outputPath, xml);
  console.log(`Sitemap generated at ${outputPath}`);
};

generateSitemap();
