import type { Project } from '../types';
import type { KeyboardEvent } from 'react';

export default function ProjectCard({ p }: { p: Project }) {
    const isPrivate = p.status === 'Privado';
    const isClickable = Boolean(p.liveUrl) && !isPrivate;

    const handleOpenLive = () => {
        if (isClickable && p.liveUrl) window.open(p.liveUrl, '_blank', 'noopener,noreferrer');
    };

    const onKey = (e: KeyboardEvent<HTMLElement>) => {
        if ((e.key === 'Enter' || e.key === ' ') && isClickable) {
            e.preventDefault();
            handleOpenLive();
        }
    };

    return (
        <article
            className={`group rounded-2xl border border-neutral-200 overflow-hidden bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition
        ${isClickable ? 'hover:shadow-lg cursor-pointer' : 'opacity-95 cursor-default'}`}
            onClick={(e) => {
                const tag = (e.target as HTMLElement).tagName.toLowerCase();
                if (tag !== 'a' && tag !== 'button') handleOpenLive();
            }}
            role={isClickable ? 'link' : 'article'}
            tabIndex={isClickable ? 0 : -1}
            onKeyDown={onKey}
            aria-label={`${p.title}${isClickable ? ' — abrir demo' : ''}`}
        >
            {/* Media: cover → iframe (si se permite) → logo → gradiente */}
            <div className="relative h-44 bg-neutral-100 overflow-hidden">
                {p.cover ? (
                    <img
                        src={p.cover}
                        alt={`Portada de ${p.title}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                ) : p.liveUrl && p.useIframePreview ? (
                    <iframe
                        src={p.liveUrl}
                        className="absolute top-0 left-0 w-[400%] h-[400%] scale-[0.25] origin-top-left pointer-events-none"
                        loading="lazy"
                        sandbox=""
                        aria-label={`Preview de ${p.title}`}
                    />
                ) : p.logo ? (
                    <div className={`w-full h-full flex items-center justify-center ${p.logoBg || 'bg-gradient-to-br from-accent/10 to-purpleApple/10'}`}>
                        <img
                            src={p.logo}
                            alt={`Logo de ${p.title}`}
                            className="max-h-20 max-w-[70%] object-contain"
                            loading="lazy"
                        />
                    </div>
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-accent/10 to-purpleApple/10" />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
            </div>

            <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="font-medium text-ink">{p.title}</h3>
                    <div className="flex items-center gap-1">
                        {p.status && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
                                {p.status}
                            </span>
                        )}
                    </div>
                </div>

                <p className="text-sm text-neutral-700 mt-1 line-clamp-2">{p.description}</p>
                {p.note && <p className="text-[11px] text-graphite mt-1">{p.note}</p>}

                <div className="flex flex-wrap gap-1 mt-3">
                    {p.tech.map((t) => (
                        <span key={t} className="text-[11px] px-2 py-0.5 rounded bg-surface border border-neutral-200">
                            {t}
                        </span>
                    ))}
                </div>

                <div className="mt-4 flex gap-2">
                    {p.repoUrl ? (
                        <a
                            className="text-sm px-3 py-1.5 rounded-lg border border-neutral-200 hover:bg-white"
                            href={p.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                        >
                            GitHub
                        </a>
                    ) : (
                        <button
                            className="text-sm px-3 py-1.5 rounded-lg border border-neutral-200 text-graphite"
                            onClick={(e) => e.stopPropagation()}
                            title="Repositorio privado"
                        >
                            Repo privado
                        </button>
                    )}

                    {isClickable ? (
                        <a
                            className="text-sm px-3 py-1.5 rounded-lg bg-accent text-white"
                            href={p.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                        >
                            Live
                        </a>
                    ) : (
                        <button
                            className="text-sm px-3 py-1.5 rounded-lg bg-neutral-200 text-neutral-700"
                            onClick={(e) => e.stopPropagation()}
                            title={isPrivate ? 'Demo privada' : 'Próximamente'}
                        >
                            {isPrivate ? 'Demo privada' : 'Próximamente'}
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
}
