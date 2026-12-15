import { access, readFile } from 'node:fs/promises';

const index = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const styles = await readFile(new URL('../notebook.css', import.meta.url), 'utf8');
const robots = await readFile(new URL('../robots.txt', import.meta.url), 'utf8');
const sitemap = await readFile(new URL('../sitemap.xml', import.meta.url), 'utf8');
const privacy = await readFile(new URL('../privacy.html', import.meta.url), 'utf8');
const analyticsConfig = await readFile(new URL('../analytics-config.js', import.meta.url), 'utf8');

const checks = [
  ['lang pt-BR', index.includes('lang="pt-BR"')],
  ['viewport meta', index.includes('name="viewport"')],
  ['meta description', index.includes('name="description"')],
  ['canonical', index.includes('rel="canonical"')],
  ['main landmark', index.includes('<main id="conteudo">')],
  ['single H1', (index.match(/<h1\b/g) || []).length === 1],
  ['whatsapp CTA', index.includes('wa.me/5511952305274')],
  ['linkedin', index.includes('linkedin.com/in/vanessa-zillig-19ab891a1')],
  ['privacy link', index.includes('./privacy.html')],
  ['optimized portrait', index.includes('./assets/vanessa-portrait.webp')],
  ['portrait alt text', index.includes('alt="Retrato profissional de Vanessa Zillig"')],
  ['notebook motion and controls', index.includes('./notebook.js') && index.includes('data-open-notebook')],
  ['reduced motion', styles.includes('prefers-reduced-motion')],
  ['mobile breakpoint', styles.includes('@media (max-width: 520px)')],
  ['robots sitemap', robots.includes('Sitemap:')],
  ['custom domain canonical', index.includes('https://vanessazillig.com/')],
  ['custom domain og:url', index.includes('property="og:url" content="https://vanessazillig.com/"')],
  ['robots custom sitemap', robots.includes('https://vanessazillig.com/sitemap.xml')],
  ['sitemap custom domain', sitemap.includes('https://vanessazillig.com/')],
  ['no old Pages URL in SEO files', !index.includes('rsemsaco.github.io/site-vanessa-zillig') && !robots.includes('rsemsaco.github.io/site-vanessa-zillig') && !sitemap.includes('rsemsaco.github.io/site-vanessa-zillig')],
  ['analytics config loaded', index.includes('./analytics-config.js')],
  ['GA4 measurement ID', analyticsConfig.includes("measurementId: 'G-QYEY4RXG90'")],
  ['lead event tracking', (await readFile(new URL('../script.js', import.meta.url), 'utf8')).includes("'generate_lead'")],
  ['privacy analytics disclosure', privacy.includes('Google Analytics 4 (GA4)')]
];

const localResources = Array.from(index.matchAll(/(?:src|href)="(\.\/[^"#]+)"/g), ([, path]) => path);
for (const [, path] of styles.matchAll(/url\("(\.\/[^"]+)"\)/g)) localResources.push(path);
for (const path of new Set(localResources)) {
  const exists = await access(new URL(path, new URL('../', import.meta.url))).then(() => true, () => false);
  checks.push([`local resource ${path}`, exists]);
}

const failed = checks.filter(([, ok]) => !ok);

for (const [label, ok] of checks) {
  console.log(`${ok ? '✓' : '✗'} ${label}`);
}

if (failed.length) {
  console.error(`\n${failed.length} check(s) failed.`);
  process.exit(1);
}

console.log('\nAll static integrity checks passed.');
