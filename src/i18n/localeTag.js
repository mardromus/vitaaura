/** @param {'en' | 'hi' | 'mr'} locale */
export function localeTag(locale) {
  if (locale === 'hi') return 'hi-IN';
  if (locale === 'mr') return 'mr-IN';
  return 'en-US';
}
