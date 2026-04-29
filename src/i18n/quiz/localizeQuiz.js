import overlayHi from './questionOverlay.hi.js';
import overlayMr from './questionOverlay.mr.js';

const CATEGORY_LABEL = {
  hi: {
    'Physical Health': 'शारीरिक स्वास्थ्य',
    'Mental & Emotional': 'मानसिक और भावनात्मक',
    'Lifestyle & Diet': 'जीवनशैली और आहार',
    'Energy & Spiritual': 'ऊर्जा और आध्यात्मिकता',
  },
  mr: {
    'Physical Health': 'शारीरिक आरोग्य',
    'Mental & Emotional': 'मानसिक व भावनिक',
    'Lifestyle & Diet': 'जीवनशैली व आहार',
    'Energy & Spiritual': 'ऊर्जा व आध्यात्मिकता',
  },
};

/** @param {'en'|'hi'|'mr'} locale @param {string} englishCat */
export function localizeCategory(locale, englishCat) {
  if (locale === 'en') return englishCat;
  return CATEGORY_LABEL[locale]?.[englishCat] ?? englishCat;
}

/** @param {'en'|'hi'|'mr'} locale */
export function localizeQuizQuestion(locale, q) {
  if (!q || locale === 'en') return q;
  const catMap = CATEGORY_LABEL[locale];
  const overlayMap = locale === 'hi' ? overlayHi : overlayMr;
  const ov = overlayMap[q.id];
  const category = catMap?.[q.category] ?? q.category;
  const question = ov?.q ?? q.question;
  let options = q.options;
  if (q.type === 'choice' && ov?.opts?.length) {
    options = q.options.map((opt, i) => ({
      ...opt,
      text: ov.opts[i] ?? opt.text,
    }));
  }
  return { ...q, category, question, options };
}

/** Radar chart labels — short dosha names */
export function doshaRadarLabels(locale, t) {
  if (locale === 'en') return ['Vata', 'Pitta', 'Kapha'];
  return [t('dosha.short.vata'), t('dosha.short.pitta'), t('dosha.short.kapha')];
}
