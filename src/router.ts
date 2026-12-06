import { useSyncExternalStore } from 'react';

/** Router mínimo por pathname: "/" (portfolio) y "/cv". Firebase Hosting ya reescribe todo a index.html. */

function subscribe(cb: () => void) {
    window.addEventListener('popstate', cb);
    return () => window.removeEventListener('popstate', cb);
}

export function usePath() {
    return useSyncExternalStore(subscribe, () => window.location.pathname.replace(/\/+$/, '') || '/');
}

export function navigate(path: string) {
    if (window.location.pathname !== path) {
        window.history.pushState({}, '', path);
        window.dispatchEvent(new PopStateEvent('popstate'));
    }
    window.scrollTo({ top: 0 });
}

function flash(el: HTMLElement) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.add('flash-gradient', 'rounded-2xl');
    setTimeout(() => el.classList.remove('flash-gradient', 'rounded-2xl'), 900);
}

/** Scrollea a una sección del portfolio; si estamos en /cv, vuelve primero a "/". */
export function goToSection(id: string) {
    const el = document.getElementById(id);
    if (el) return flash(el);
    navigate('/');
    setTimeout(() => {
        const target = document.getElementById(id);
        if (target) flash(target);
    }, 60);
}

/** Handler para <a href="..."> que navega sin recargar (respeta ctrl/cmd+click). */
export function linkHandler(action: () => void) {
    return (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        action();
    };
}
