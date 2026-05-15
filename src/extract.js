import { JSDOM } from 'jsdom';
import { Readability } from '@mozilla/readability';

export function extract(html, url) {
  const dom = new JSDOM(html, { url });
  const reader = new Readability(dom.window.document);
  const article = reader.parse();
  return article;
}
