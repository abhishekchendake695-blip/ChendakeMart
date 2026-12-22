import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { config } from './env';

function tag<T extends HTMLElement>(selector: string, create: () => T): T {
  const found = document.head.querySelector<T>(selector);
  if (found) return found;
  const el = create();
  document.head.appendChild(el);
  return el;
}

export function useSeo(title: string, description: string) {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = `${title} | ChendakeMart`;
    const meta = (attr: 'name' | 'property', key: string, value: string) =>
      tag(`meta[${attr}="${key}"]`, () => {
        const m = document.createElement('meta');
        m.setAttribute(attr, key);
        return m;
      }).setAttribute('content', value);
    meta('name', 'description', description);
    meta('property', 'og:title', document.title);
    meta('property', 'og:description', description);
    const url = (config.siteUrl || window.location.origin) + pathname;
    meta('property', 'og:url', url);
    tag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' })).setAttribute('href', url);
  }, [title, description, pathname]);
}
