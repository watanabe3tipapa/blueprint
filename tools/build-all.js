#!/usr/bin/env node
import { listConfigs } from '../src/config.js';
import { convert } from '../src/convert.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function main() {
  // 1. Build all configured sites
  const configs = listConfigs();

  if (configs.length === 0) {
    console.log('No sites configured. Skipping conversion.');
  } else {
    for (const c of configs) {
      console.log(`\nBuilding ${c.slug} (${c.url})...`);
      try {
        await convert(c.slug, c.url);
      } catch (err) {
        console.error(`Failed to build ${c.slug}: ${err.message}`);
        process.exit(1);
      }
    }
  }

  // 2. Copy assets to dist
  const assetsSrc = path.resolve(__dirname, '../templates/assets');
  const assetsDest = path.resolve(__dirname, '../dist/assets');
  fs.mkdirSync(assetsDest, { recursive: true });
  fs.cpSync(assetsSrc, assetsDest, { recursive: true });
  console.log('\nAssets copied to dist/assets/');

  // 3. Copy portal as index.html
  fs.copyFileSync(
    path.resolve(__dirname, '../templates/portal.html'),
    path.resolve(__dirname, '../dist/index.html'),
  );
  console.log('Portal copied to dist/index.html');

  // 4. Generate sites.json for portal
  const sites = configs.map(c => ({
    slug: c.slug,
    title: c.title || c.slug,
    url: c.url,
  }));
  fs.writeFileSync(
    path.resolve(__dirname, '../dist/sites.json'),
    JSON.stringify(sites, null, 2) + '\n',
  );
  console.log('sites.json generated');

  console.log('\nBuild complete. Output in dist/');
}

main();
