// i18n.js
// Lightweight i18n system for EN/DA
import { TRANSLATIONS, getTranslation } from './translations.js';

const LANG_KEY = 'aaa_lang';
const DEFAULT_LANG = 'en';

export function getCurrentLang() {
  return localStorage.getItem(LANG_KEY) || DEFAULT_LANG;
}

export function setCurrentLang(lang) {
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.lang = lang;
}

export function toggleLang() {
  const lang = getCurrentLang() === 'en' ? 'da' : 'en';
  setCurrentLang(lang);
  applyTranslations();
}

export function applyTranslations() {
  const lang = getCurrentLang();
  document.documentElement.lang = lang;
  // Text content
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = getTranslation(lang, key);
  });
  // Placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = getTranslation(lang, key);
  });
  // Titles
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    el.title = getTranslation(lang, key);
  });
  // aria-labels
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    el.setAttribute('aria-label', getTranslation(lang, key));
  });
  // Update language button(s)
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.textContent = lang.toUpperCase();
  });
}

export function initI18n() {
  // Set lang on load
  setCurrentLang(getCurrentLang());
  // Attach event to language button(s)
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.onclick = toggleLang;
  });
  applyTranslations();
}
