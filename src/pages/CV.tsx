import type { ReactNode } from 'react';
import { personal } from '../data/personal';
import { projects, previousProjects } from '../data/projects';
import { useLang } from '../i18n/context';

function CvSection({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="cv-section mt-5">
            <h2 className="cv-heading text-xs font-semibold uppercase tracking-wider text-accent border-b border-neutral-200 pb-1">{title}</h2>
            <div className="mt-2">{children}</div>
        </section>
    );
}

const stripProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function CV() {
    const { lang, t } = useLang();

    return (
        <div className="max-w-3xl mx-auto">
            <div className="no-print flex items-center justify-between mb-4">
                <p className="text-sm text-neutral-500">{t.cv.heading}</p>
                <button
                    type="button"
                    onClick={() => window.print()}
                    className="text-sm px-3 py-1.5 rounded-lg bg-accent text-white hover:opacity-90"
                >
                    {t.cv.print}
                </button>
            </div>

            <article className="cv-sheet bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 text-ink">
                {/* Encabezado */}
                <header>
                    <h1 className="text-2xl font-semibold tracking-tight">{personal.name}</h1>
                    <p className="text-sm font-medium text-neutral-700 mt-0.5">{personal.title[lang]}</p>
                    <p className="cv-contact text-xs text-neutral-600 mt-2 flex flex-wrap gap-x-3 gap-y-1">
                        <a href={`mailto:${personal.email}`}>{personal.email}</a>
                        <span>+{personal.whatsappInt}</span>
                        <span>{personal.location}</span>
                        <a href={personal.linkedin} target="_blank" rel="noreferrer">{stripProtocol(personal.linkedin)}</a>
                        <a href={personal.github} target="_blank" rel="noreferrer">{stripProtocol(personal.github)}</a>
                    </p>
                </header>

                <CvSection title={t.cv.summary}>
                    <div className="space-y-1.5 text-sm text-neutral-800 leading-relaxed">
                        {t.about.paragraphs.map((para) => (
                            <p key={para}>{para}</p>
                        ))}
                    </div>
                </CvSection>

                <CvSection title={t.cv.experience}>
                    <div className="space-y-3">
                        {t.experience.items.map((item) => (
                            <div key={item.role} className="cv-avoid-break">
                                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                                    <h3 className="text-sm font-semibold">
                                        {item.role} <span className="font-normal text-neutral-600">— {item.org}</span>
                                    </h3>
                                    <span className="text-xs text-neutral-500">{item.period}</span>
                                </div>
                                <ul className="mt-1 text-sm text-neutral-800 list-disc pl-5 space-y-0.5">
                                    {item.bullets.map((b) => (
                                        <li key={b}>{b}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </CvSection>

                <CvSection title={t.cv.projects}>
                    <div className="space-y-3">
                        {projects.map((p) => (
                            <div key={p.id} className="cv-avoid-break">
                                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                                    <h3 className="text-sm font-semibold">
                                        {p.title} <span className="font-normal text-neutral-600">— {p.description[lang]}</span>
                                    </h3>
                                    {p.liveUrl && (
                                        <a className="text-xs text-accent" href={p.liveUrl} target="_blank" rel="noreferrer">
                                            {p.cvLinkLabel?.[lang] ?? stripProtocol(p.liveUrl)}
                                        </a>
                                    )}
                                </div>
                                {p.availability && <p className="text-xs text-neutral-600">{p.availability[lang]}</p>}
                                {p.highlights && (
                                    <ul className="cv-inline-list mt-1 text-sm text-neutral-800 list-disc pl-5 space-y-0.5">
                                        {p.highlights.map((h) => (
                                            <li key={h.es}>{h[lang]}</li>
                                        ))}
                                    </ul>
                                )}
                                <p className="text-xs text-neutral-500 mt-1">{p.tech.join(' · ')}</p>
                            </div>
                        ))}
                    </div>

                    <div className="cv-prev mt-4">
                    <h3 className="text-xs font-semibold text-neutral-600">{t.cv.previousProjects}</h3>
                    <ul className="cv-inline-list mt-1 text-sm text-neutral-800 list-disc pl-5 space-y-0.5">
                        {previousProjects.map((p) => (
                            <li key={p.id}>
                                <b>{p.title}</b><span className="cv-print-hide"> — {p.description[lang]}</span> <i className="text-neutral-500">{p.tech.join(' · ')}</i>
                            </li>
                        ))}
                    </ul>
                    </div>
                </CvSection>

                <CvSection title={t.cv.ai}>
                    <ul className="text-sm text-neutral-800 list-disc pl-5 space-y-0.5">
                        {t.ai.items.map((item) => (
                            <li key={item.title}>
                                <b>{item.title}:</b> {item.text}
                            </li>
                        ))}
                    </ul>
                </CvSection>

                <CvSection title={t.cv.skills}>
                    <p className="text-sm text-neutral-800">{t.skills.join(' · ')}</p>
                </CvSection>

                <div className="grid sm:grid-cols-2 gap-x-6">
                    <CvSection title={t.cv.education}>
                        <p className="text-sm text-neutral-800">{t.cv.educationItem}</p>
                    </CvSection>
                    <CvSection title={t.cv.languages}>
                        <p className="text-sm text-neutral-800">{t.cv.languagesItem}</p>
                    </CvSection>
                </div>
            </article>
        </div>
    );
}
