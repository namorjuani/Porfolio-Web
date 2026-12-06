import { createContext, useContext } from 'react';
import { translations, type Dict } from '../data/i18n';
import type { Lang } from '../types';

export type LangContextValue = {
    lang: Lang;
    setLang: (lang: Lang) => void;
    t: Dict;
};

export const LangContext = createContext<LangContextValue>({
    lang: 'es',
    setLang: () => {},
    t: translations.es,
});

export function useLang() {
    return useContext(LangContext);
}

export const LANG_STORAGE_KEY = 'lang';

/** Idioma inicial: el guardado, si no el del navegador (es → ES, resto → EN). */
export function initialLang(): Lang {
    try {
        const saved = localStorage.getItem(LANG_STORAGE_KEY);
        if (saved === 'es' || saved === 'en') return saved;
    } catch {
        // localStorage no disponible
    }
    return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
}
