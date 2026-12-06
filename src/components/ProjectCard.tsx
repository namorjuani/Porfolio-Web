import type { KeyboardEvent, MouseEvent } from 'react';
import type { Project } from '../types';
import { useLang } from '../i18n/context';

type Props = { p: Project; compact?: boolean };

export default function ProjectCard({ p, compact = false }: Props) {
    const { lang, t } = useLang();
    const isPrivate = p.status === 'private';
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

    const onCardClick = (e: MouseEvent<HTMLElement>) => {
        if ((e.target as HTMLElement).closest('a, button')) return;
        handleOpenLive();
    };

    const stop = (e: MouseEvent) => e.stopPropagation();

    return (
        <article
            className={`group flex flex-col rounded-2xl border border-neutral-200 overflow-hidden bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition
        ${isClickable ? 'hover:shadow-lg cursor-pointer' : 'cursor-default'}`}
            onClick={onCardClick}
            role={isClickable ? 'link' : undefined}
            tabIndex={isClickable ? 0 : undefined}
            onKeyDown={onKey}
            aria-label={`${p.title}${isClickable ? ` — ${t.projects.openDemo}` : ''}`}
        >
            {/* Media: cover → iframe (si se permite) → logo → título sobre gradiente */}
            {!compact && (
                <div className="relative h-28 bg-neutral-100 overflow-hidden">
                    {p.cover ? (
                        <img
                            src={p.cover}
                            alt={`${t.projects.coverAlt} ${p.title}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                        />
                    ) : p.liveUrl && p.useIframePreview ? (
                        <iframe
                            src={p.liveUrl}
                            className="absolute top-0 left-0 w-[400%] h-[400%] scale-[0.25] origin-top-left pointer-events-none"
                            loading="lazy"
                            sandbox=""
                            title={`${t.projects.previewLabel} ${p.title}`}
                        />
                    ) : p.logo ? (
                        <div className={`w-full h-full flex items-center justify-center ${p.logoBg || 'bg-gradient-to-br from-accent/10 to-purpleApple/10'}`}>
                            <img
                                src={p.logo}
                                alt={`${t.projects.logoAlt} ${p.title}`}
                                className="max-h-16 max-w-[70%] object-contain"
                                loading="lazy"
                            />
                        </div>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/15 to-purpleApple/15">
                            <span className="text-2xl font-semibold tracking-tight bg-gradient-to-r from-accent to-purpleApple bg-clip-text text-transparent">
                                {p.title}
                            </span>
                        </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
                </div>
            )}

            <div className={`flex flex-col flex-1 ${compact ? 'p-3' : 'p-4'}`}>
                <div className="flex items-start justify-between gap-2">
                    <h3 className={`font-medium text-ink ${compact ? 'text-sm' : ''}`}>{p.title}</h3>
                    {p.status && (
                        <span className="shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
                            {t.projects.status[p.status]}
                        </span>
                    )}
                </div>

                <p className={`text-neutral-700 mt-1 ${compact ? 'text-xs' : 'text-sm'}`}>{p.description[lang]}</p>

                {p.availability && (
                    <p className="text-xs font-medium text-accent mt-2">{p.availability[lang]}</p>
                )}

                {!compact && p.highlights && p.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1 text-xs text-neutral-700 list-disc pl-4 marker:text-accent/60">
                        {p.highlights.map((h) => (
                            <li key={h.es}>{h[lang]}</li>
                        ))}
                    </ul>
                )}

                <div className="flex flex-wrap gap-1 mt-3">
                    {p.tech.map((tech) => (
                        <span key={tech} className="text-[11px] px-2 py-0.5 rounded bg-surface border border-neutral-200">
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="mt-auto pt-4 flex flex-wrap items-center gap-2">
                    {p.repoUrl ? (
                        <a
                            className="text-sm px-3 py-1.5 rounded-lg border border-neutral-200 hover:bg-white"
                            href={p.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={stop}
                        >
                            GitHub
                        </a>
                    ) : (
                        <span className="text-[11px] text-graphite">{t.projects.privateRepo}</span>
                    )}

                    {p.note && <span className="text-[11px] text-graphite">· {p.note[lang]}</span>}

                    {isClickable && (
                        <a
                            className="ml-auto text-sm px-3 py-1.5 rounded-lg bg-accent text-white"
                            href={p.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={stop}
                        >
                            {p.liveLabel?.[lang] ?? t.projects.live}
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
