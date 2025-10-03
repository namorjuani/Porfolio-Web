import { personal } from '../data/personal';

function scrollToAndFlash(id: string) {
    return (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const el = document.getElementById(id);
        if (!el) return;
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.classList.add('flash-gradient', 'rounded-2xl');
        setTimeout(() => el.classList.remove('flash-gradient', 'rounded-2xl'), 900);
    };
}

export default function Header() {
    const subject = 'Contacto desde tu portfolio';
    const body = 'Hola Juani, vi tu portfolio y...';
    const gmailURL =
        `https://mail.google.com/mail/?view=cm&fs=1` +
        `&to=${encodeURIComponent(personal.email)}` +
        `&su=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

    const iconBtn =
        'inline-flex items-center justify-center w-9 h-9 rounded-full border border-neutral-200 hover:bg-white/70 text-neutral-700';

    return (
        <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b border-neutral-200">
            <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
                <div className="font-semibold tracking-tight">
                    <span className="bg-gradient-to-r from-accent to-purpleApple bg-clip-text text-transparent">PORTFOLIO WEB</span>
                </div>

                <nav className="hidden sm:flex gap-6 text-sm text-neutral-700">
                    <a href="#proyectos" onClick={scrollToAndFlash('proyectos')} className="hover:text-ink">Proyectos</a>
                    <a href="#sobre-mi" onClick={scrollToAndFlash('sobre-mi')} className="hover:text-ink">Sobre mí</a>
                    {/* Quitamos el CV del header como pediste */}
                </nav>

                {/* Iconos: WhatsApp, Email (Gmail), Instagram */}
                <div className="flex items-center gap-2">
                    <a
                        className={iconBtn}
                        href={`https://wa.me/${personal.whatsappInt}?text=${encodeURIComponent('Hola Juan Ignacio, vi tu portfolio')}`}
                        target="_blank" rel="noreferrer" title="WhatsApp" aria-label="WhatsApp"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15a4 4 0 0 1-4 4H7l-4 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
                        </svg>
                    </a>

                    <a
                        className={iconBtn}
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
                        className={iconBtn}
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
