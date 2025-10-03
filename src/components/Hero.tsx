import { personal } from '../data/personal';

function goProjects(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const el = document.getElementById('proyectos');
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.add('flash-gradient', 'rounded-2xl');
    setTimeout(() => el.classList.remove('flash-gradient', 'rounded-2xl'), 900);
}

export default function Hero() {
    const hasAvatar = Boolean(personal.avatar);

    return (
        <section className="text-center flex flex-col items-center gap-4 pt-8 pb-6">
            {/* Avatar */}
            <div
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden ring-2 ring-accent/40 border border-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] bg-gradient-to-br from-accent/10 to-purpleApple/10 flex items-center justify-center"
                aria-label={`${personal.name} avatar`}
            >
                {hasAvatar ? (
                    <img
                        src={personal.avatar}
                        alt={`Foto de ${personal.name}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                ) : (
                    <span className="text-xl sm:text-2xl font-semibold text-accent">
                        {personal.initials || '??'}
                    </span>
                )}
            </div>

            <span className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/20">
                Disponible para trabajar
            </span>

            <div>
                {/* Nombre un toque más chico y con buen interlineado */}
                <h1 className="text-[28px] sm:text-[34px] font-semibold leading-tight tracking-tight bg-gradient-to-r from-accent to-purpleApple bg-clip-text text-transparent">
                    {personal.name}
                </h1>
                <p className="text-neutral-700 mt-2">
                    Frontend React · Firebase · Interfaces claras y rápidas
                </p>
            </div>

            <div className="flex gap-2">
                <a
                    className="text-sm px-4 py-2 rounded-lg border border-neutral-200 hover:bg-white/70"
                    href="#proyectos"
                    onClick={goProjects}
                >
                    Ver Proyectos
                </a>
                <a
                    className="text-sm px-4 py-2 rounded-lg border border-neutral-200 hover:bg-white/70"
                    href={personal.github}
                    target="_blank"
                    rel="noreferrer"
                >
                    GitHub
                </a>
                <a
                    className="text-sm px-4 py-2 rounded-lg border border-neutral-200 hover:bg-white/70"
                    href={personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                >
                    LinkedIn
                </a>
            </div>
        </section>
    );
}
