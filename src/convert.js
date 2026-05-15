import { extract } from './extract.js';
import { render } from './render.js';
import fs from 'fs';
import path from 'path';

export async function convert(slug, url) {
  console.log(`  Fetching ${url}...`);
  const response = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Blueprint/1.0)' },
    signal: AbortSignal.timeout(15000),
  });
  const html = await response.text();

  console.log('  Extracting content...');
  const article = extract(html, url);
  if (!article) {
    throw new Error('Failed to extract content');
  }

  console.log('  Rendering...');
  const output = render(slug, article, url);

  const outDir = path.resolve(`dist/${slug}`);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), output);

  console.log(`  Written to dist/${slug}/index.html`);
  return article;
}
