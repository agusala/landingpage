import { useSyncExternalStore } from 'react';

type Language = 'es' | 'en';
const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function storedLanguage() {
  try { return localStorage.getItem('portfolio.language'); }
  catch { return null; }
}
const saved = storedLanguage();
let chosen = saved === 'es' || saved === 'en';
let language: Language = saved === 'es' || saved === 'en' ? saved :
  navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';

function applyLanguage(next: Language) {
  language = next;
  document.documentElement.lang = next;
  document.title = next === 'es'
    ? 'Agustín Sala | Desarrollador Full Stack · Aplicaciones web y tiendas online'
    : 'Agustín Sala | Full Stack Developer · Web Apps and Online Stores';
  document.querySelector('meta[name="description"]')?.setAttribute('content', next === 'es'
    ? 'Portfolio de Agustín Sala, desarrollador full stack de aplicaciones web y tiendas online.'
    : 'Agustín Sala’s portfolio. Full-stack development for web applications and online stores.');
  listeners.forEach(listener => listener());
}

export function selectLanguage(next: Language) {
  chosen = true;
  try { localStorage.setItem('portfolio.language', next); } catch { /* Private browsing */ }
  applyLanguage(next);
}

applyLanguage(language);
if (!chosen && import.meta.env.PROD) {
  fetch('/api/language', { signal: AbortSignal.timeout(4000) })
    .then(response => response.json())
    .then(data => {
      if (!chosen && (data.language === 'es' || data.language === 'en')) applyLanguage(data.language);
    }).catch(() => { /* Keep browser language when offline */ });
}

export function useLanguage() {
  const current = useSyncExternalStore(subscribe, () => language);
  return (es: string, en: string) => current === 'es' ? es : en;
}
