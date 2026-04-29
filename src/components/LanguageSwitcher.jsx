import { useEffect, useRef, useState } from 'react';
import { Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import './LanguageSwitcher.css';

const OPTIONS = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिंदी', short: 'HI' },
  { code: 'mr', label: 'मराठी', short: 'MR' },
];

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current = OPTIONS.find((o) => o.code === locale) ?? OPTIONS[0];

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="lang-switcher" ref={ref}>
      <button
        type="button"
        className="lang-switcher__btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t('nav.language')}
      >
        <Globe size={18} className="lang-switcher__icon" aria-hidden />
        <span className="lang-switcher__short">{current.short}</span>
        <ChevronDown size={14} className={`lang-switcher__chevron ${open ? 'lang-switcher__chevron--open' : ''}`} />
      </button>
      {open && (
        <ul className="lang-switcher__menu glass" role="listbox">
          {OPTIONS.map((opt) => (
            <li key={opt.code} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={locale === opt.code}
                className={`lang-switcher__option ${locale === opt.code ? 'lang-switcher__option--active' : ''}`}
                onClick={() => {
                  setLocale(opt.code);
                  setOpen(false);
                }}
              >
                <span className="lang-switcher__option-short">{opt.short}</span>
                <span className="lang-switcher__option-label">{opt.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
