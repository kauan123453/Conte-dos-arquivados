import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
if (existingCanonical) {
  existingCanonical.href = canonicalUrl;
} else {
  const link = document.createElement('link');
  link.rel = 'canonical';
  link.href = canonicalUrl;
  document.head.appendChild(link);
}
const existingOgUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
if (existingOgUrl) {
  existingOgUrl.content = canonicalUrl;
} else {
  const meta = document.createElement('meta');
  meta.setAttribute('property', 'og:url');
  meta.content = canonicalUrl;
  document.head.appendChild(meta);
}

createRoot(document.getElementById('root')!).render(<App />);
