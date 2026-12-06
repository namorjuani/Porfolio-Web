import { useLang } from '../i18n/context';
import Section from './Section';

export default function AiWorkflow() {
    const { t } = useLang();
    return (
        <Section id="ia" title={t.ai.title}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {t.ai.items.map((item) => (
                    <article key={item.title} className="rounded-2xl border border-neutral-200 bg-white p-4">
                        <h3 className="text-sm font-medium text-ink">{item.title}</h3>
                        <p className="text-sm text-neutral-700 mt-1 leading-relaxed">{item.text}</p>
                    </article>
                ))}
            </div>
            <p className="mt-4 text-sm font-medium text-neutral-800 rounded-2xl border border-accent/20 bg-gradient-to-r from-accent/10 to-purpleApple/10 px-4 py-3">
                {t.ai.result}
            </p>
        </Section>
    );
}
