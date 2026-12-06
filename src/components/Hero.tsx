import { personal } from '../data/personal';
import { useLang } from '../i18n/context';
import { goToSection, linkHandler, navigate } from '../router';

export default function Hero() {
    const { lang, t } = useLang();
    const hasAvatar = Boolean(personal.avatar);
    const btn = 'text-sm px-4 py-2 rounded-lg border border-neutral-200 hover:bg-white/70';

    return (
        <section className="text-center flex flex-col items-center gap-4 pt-8 pb-6">
            {/* Avatar */}
            <div
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden ring-2 ring-accent/40 border border-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] bg-gradient-to-br from-accent/10 to-purpleApple/10 flex items-center justify-center"
            >
                {hasAvatar ? (
                    <img
                        src={personal.avatar}
                        alt={`${t.hero.photoAlt} ${personal.name}`}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <span className="text-xl sm:text-2xl font-semibold text-accent">
                        {personal.initials || '??'}
                    </span>
                )}
            </div>

            <span className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/20">
                {t.hero.badge}
            </span>

            <div className="max-w-2xl">
                <h1 className="text-[28px] sm:text-[34px] font-semibold leading-tight tracking-tight bg-gradient-to-r from-accent to-purpleApple bg-clip-text text-transparent">
                    {personal.name}
                </h1>
                <p className="text-neutral-800 font-medium mt-2">{personal.title[lang]}</p>
                <p className="text-sm text-neutral-600 mt-3 leading-relaxed">{t.hero.tagline}</p>
            </div>

            <div className="flex flex-wrap justify-center gap-2">
                <a className={btn} href="/#proyectos" onClick={linkHandler(() => goToSection('proyectos'))}>
                    {t.hero.viewProjects}
                </a>
                <a className={btn} href="/cv" onClick={linkHandler(() => navigate('/cv'))}>
                    {t.hero.viewCv}
                </a>
                <a className={btn} href={personal.github} target="_blank" rel="noreferrer">
                    GitHub
                </a>
                <a className={btn} href={personal.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                </a>
            </div>
        </section>
    );
}
