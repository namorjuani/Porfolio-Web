import { useLang } from '../i18n/context';
import Section from './Section';

export default function Experience() {
    const { t } = useLang();
    return (
        <Section id="experiencia" title={t.experience.title}>
            <div className="space-y-3">
                {t.experience.items.map((item) => (
                    <article key={item.role} className="rounded-2xl border border-neutral-200 bg-white p-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <h3 className="font-medium text-ink">
                                {item.role} <span className="text-neutral-500 font-normal">— {item.org}</span>
                            </h3>
                            <span className="text-xs text-graphite">{item.period}</span>
                        </div>
                        <ul className="mt-2 space-y-1 text-sm text-neutral-700 list-disc pl-5 marker:text-accent/60">
                            {item.bullets.map((b) => (
                                <li key={b}>{b}</li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </Section>
    );
}
