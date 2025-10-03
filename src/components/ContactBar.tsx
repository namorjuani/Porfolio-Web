import { personal } from '../data/personal';

export default function ContactBar() {
    const items = [
        { label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
        { label: 'WhatsApp', value: `+${personal.whatsappInt}`, href: `https://wa.me/${personal.whatsappInt}` },
        { label: 'Instagram', value: personal.instagram.replace('https://instagram.com/', '@'), href: personal.instagram },
        { label: 'Ubicación', value: personal.location },
    ];
    return (
        <section className="mt-8 grid sm:grid-cols-4 gap-3" aria-label="contacto">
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
