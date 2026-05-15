import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITES_DIR = path.resolve(__dirname, '../sites');

function ensureDir() {
  fs.mkdirSync(SITES_DIR, { recursive: true });
}

export function saveConfig(slug, data) {
  ensureDir();
  fs.writeFileSync(
    path.join(SITES_DIR, `${slug}.json`),
    JSON.stringify(data, null, 2) + '\n',
  );
}

export function loadConfig(slug) {
  const filePath = path.join(SITES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

export function listConfigs() {
  ensureDir();
  const files = fs.readdirSync(SITES_DIR).filter(f => f.endsWith('.json'));
  return files.map(f => {
    const slug = f.replace('.json', '');
    const data = loadConfig(slug);
    return { slug, ...data };
  });
}

export function deleteConfig(slug) {
  const filePath = path.join(SITES_DIR, `${slug}.json`);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
}
