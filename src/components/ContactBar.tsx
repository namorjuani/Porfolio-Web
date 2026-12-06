import { personal } from '../data/personal';
import { useLang } from '../i18n/context';

export default function ContactBar() {
    const { t } = useLang();
    const items = [
        { label: t.contact.email, value: personal.email, href: `mailto:${personal.email}` },
        { label: t.contact.whatsapp, value: `+${personal.whatsappInt}`, href: `https://wa.me/${personal.whatsappInt}` },
        {
            label: t.contact.instagram,
            value: personal.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, '@').replace(/\/$/, ''),
            href: personal.instagram,
        },
        { label: t.contact.location, value: personal.location },
    ];
    return (
        <section className="mt-10 grid sm:grid-cols-4 gap-3" aria-label={t.contact.label}>
            {items.map((c) => (
                <div key={c.label} className="rounded-xl border border-neutral-200 p-3">
                    <div className="text-xs text-neutral-500">{c.label}</div>
                    {c.href ? (
                        <a
                            className="text-sm underline block truncate max-w-full"
                            href={c.href}
                            target="_blank"
                            rel="noreferrer"
                            title={c.value}
                        >
                            {c.value}
                        </a>
                    ) : (
                        <div className="text-sm truncate" title={c.value}>{c.value}</div>
                    )}
                </div>
            ))}
        </section>
    );
}
