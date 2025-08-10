import { useEffect, useState } from 'react';
import i18n from '../i18n';

export default function LanguageToggle() {
  const [lang, setLang] = useState(() => (localStorage.getItem('lang') || 'EN'));
  useEffect(() => {
    const lc = lang === 'EN' ? 'en' : 'he';
    i18n.changeLanguage(lc);
    document.documentElement.setAttribute('dir', lc === 'he' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lc);
    localStorage.setItem('lang', lang);
  }, [lang]);
  return (
    <button aria-label="Language" className="btn-secondary" onClick={() => setLang(lang === 'EN' ? 'HE' : 'EN')}>
      {lang}
    </button>
  );
}


