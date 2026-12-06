import { personal } from '../data/personal';
import { useLang } from '../i18n/context';
import { goToSection, linkHandler, navigate, usePath } from '../router';
import type { Lang } from '../types';

const LANGS: Lang[] = ['es', 'en'];

export default function Header() {
    const { lang, setLang, t } = useLang();
    const path = usePath();
    const onCv = path === '/cv';

    const gmailURL =
        `https://mail.google.com/mail/?view=cm&fs=1` +
        `&to=${encodeURIComponent(personal.email)}` +
        `&su=${encodeURIComponent(t.contactMsg.emailSubject)}` +
        `&body=${encodeURIComponent(t.contactMsg.emailBody)}`;

    const iconBtn =
        'inline-flex items-center justify-center w-9 h-9 rounded-full border border-neutral-200 hover:bg-white/70 text-neutral-700';

    const sections = [
        { id: 'experiencia', label: t.nav.experience },
        { id: 'proyectos', label: t.nav.projects },
        { id: 'sobre-mi', label: t.nav.about },
        { id: 'ia', label: t.nav.ai },
    ];

    const navLink = 'hover:text-ink whitespace-nowrap';

    return (
        <header className="no-print sticky top-0 z-10 backdrop-blur bg-white/70 border-b border-neutral-200">
            <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
                <a href="/" onClick={linkHandler(() => navigate('/'))} className="font-semibold tracking-tight">
                    <span className="bg-gradient-to-r from-accent to-purpleApple bg-clip-text text-transparent">PORTFOLIO WEB</span>
                </a>

                <nav className="hidden md:flex gap-5 text-sm text-neutral-700">
                    {onCv && (
                        <a href="/" onClick={linkHandler(() => navigate('/'))} className={navLink}>
                            {t.nav.home}
                        </a>
                    )}
                    {sections.map((s) => (
                        <a key={s.id} href={`/#${s.id}`} onClick={linkHandler(() => goToSection(s.id))} className={navLink}>
                            {s.label}
                        </a>
                    ))}
                    <a
                        href="/cv"
                        onClick={linkHandler(() => navigate('/cv'))}
                        className={`${navLink} ${onCv ? 'text-ink font-medium' : ''}`}
                        aria-current={onCv ? 'page' : undefined}
                    >
                        {t.nav.cv}
                    </a>
                </nav>

                <div className="flex items-center gap-2">
                    {/* Selector de idioma */}
                    <div
                        role="group"
                        aria-label={t.nav.langLabel}
                        className="inline-flex rounded-full border border-neutral-200 p-0.5 text-xs font-medium"
                    >
                        {LANGS.map((l) => (
                            <button
                                key={l}
                                type="button"
                                onClick={() => setLang(l)}
                                aria-pressed={lang === l}
                                className={`px-2.5 py-1 rounded-full transition ${
                                    lang === l ? 'bg-ink text-white' : 'text-neutral-600 hover:text-ink'
                                }`}
                            >
                                {l.toUpperCase()}
                            </button>
                        ))}
                    </div>

                    {/* CV en mobile (el nav se oculta) */}
                    <a
                        href="/cv"
                        onClick={linkHandler(() => navigate('/cv'))}
                        className="md:hidden text-xs px-2.5 py-1.5 rounded-full border border-neutral-200 text-neutral-700"
                    >
                        {t.nav.cv}
                    </a>

                    <a
                        className={`${iconBtn} hidden sm:inline-flex`}
                        href={`https://wa.me/${personal.whatsappInt}?text=${encodeURIComponent(t.contactMsg.whatsapp)}`}
                        target="_blank" rel="noreferrer" title="WhatsApp" aria-label="WhatsApp"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15a4 4 0 0 1-4 4H7l-4 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
                        </svg>
                    </a>

                    <a
                        className={`${iconBtn} hidden sm:inline-flex`}
                        href={gmailURL}
                        target="_blank" rel="noreferrer" title="Email (Gmail)" aria-label="Email (Gmail)"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 4h16v16H4z" />
                            <path d="M22 6l-10 7L2 6" />
                        </svg>
                    </a>

                    <a
                        className={`${iconBtn} hidden sm:inline-flex`}
                        href={personal.instagram}
                        target="_blank" rel="noreferrer" title="Instagram" aria-label="Instagram"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="5" />
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                            <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
                        </svg>
                    </a>
                </div>
            </div>
        </header>
    );
}
