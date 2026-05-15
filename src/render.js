import nunjucks from 'nunjucks';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const templatePath = path.resolve(__dirname, '../templates/blueprint.html');
const template = fs.readFileSync(templatePath, 'utf-8');

export function render(slug, article, sourceUrl) {
  return nunjucks.renderString(template, {
    title: article?.title || slug,
    content: article?.content || '<p>No content extracted.</p>',
    slug,
    sourceUrl,
  });
}
