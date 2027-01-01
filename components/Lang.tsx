'use client';
import { useEffect, useState } from 'react';

export default function Lang() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');

  useEffect(() => {
    const saved = (localStorage.getItem('lang') as 'ar' | 'en') || 'ar';
    apply(saved);
    setLang(saved);
  }, []);

  function apply(l: 'ar' | 'en') {
    document.documentElement.dataset.lang = l;
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('lang', l);
  }

  return (
    <button
      onClick={() => {
        const next = lang === 'ar' ? 'en' : 'ar';
        apply(next);
        setLang(next);
      }}
      className="rounded-full border border-current/30 px-4 py-2 text-xs font-semibold opacity-80 transition hover:opacity-100"
      aria-label="تغيير اللغة / Switch language"
    >
      {lang === 'ar' ? 'EN' : 'عربي'}
    </button>
  );
}
