import { Command } from 'commander';
import { convert } from './convert.js';
import { saveConfig, loadConfig, listConfigs, deleteConfig } from './config.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const program = new Command();

program
  .name('blueprint')
  .description('URLをBlueprintデザインに変換するツール')
  .version('1.0.0');

program
  .command('add')
  .argument('<slug>', 'サイト識別子')
  .argument('<url>', '変換対象のURL')
  .action(async (slug, url) => {
    try {
      console.log(`Converting ${url}...`);
      const article = await convert(slug, url);
      saveConfig(slug, {
        url,
        title: article?.title || slug,
        addedAt: new Date().toISOString(),
      });
      console.log(`Done! dist/${slug}/index.html`);
    } catch (err) {
      console.error('Error:', err.message);
      process.exit(1);
    }
  });

program
  .command('remove')
  .argument('<slug>', 'サイト識別子')
  .action((slug) => {
    deleteConfig(slug);
    const distDir = path.resolve(__dirname, `../dist/${slug}`);
    if (fs.existsSync(distDir)) {
      fs.rmSync(distDir, { recursive: true });
    }
    console.log(`Removed ${slug}`);
  });

program
  .command('list')
  .action(() => {
    const configs = listConfigs();
    if (configs.length === 0) {
      console.log('No sites configured.');
      return;
    }
    for (const c of configs) {
      console.log(`${c.slug} → ${c.url}`);
    }
  });

program
  .command('build')
  .argument('[slug]', 'サイト識別子（省略時は全サイト）')
  .action(async (slug) => {
    try {
      if (slug) {
        const config = loadConfig(slug);
        if (!config) {
          console.error(`Site "${slug}" not found.`);
          process.exit(1);
        }
        console.log(`Building ${slug}...`);
        await convert(slug, config.url);
      } else {
        const configs = listConfigs();
        if (configs.length === 0) {
          console.log('No sites configured.');
          return;
        }
        for (const c of configs) {
          console.log(`Building ${c.slug}...`);
          await convert(c.slug, c.url);
        }
      }
      console.log('Build complete.');
    } catch (err) {
      console.error('Error:', err.message);
      process.exit(1);
    }
  });

program.parse();
