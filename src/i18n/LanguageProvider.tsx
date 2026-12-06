import { useEffect, useState, type ReactNode } from 'react';
import { translations } from '../data/i18n';
import type { Lang } from '../types';
import { LangContext, LANG_STORAGE_KEY, initialLang } from './context';

export default function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Lang>(initialLang);
    const t = translations[lang];

    useEffect(() => {
        document.documentElement.lang = lang;
        document.title = t.meta.title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
        try {
            localStorage.setItem(LANG_STORAGE_KEY, lang);
        } catch {
            // localStorage no disponible
        }
    }, [lang, t]);

    return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}
