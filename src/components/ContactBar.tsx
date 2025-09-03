import { personal } from '../data/personal';

export default function ContactBar() {
    const items = [
        {
            label: 'Email',
            value: personal.email,
            href: `mailto:${personal.email}?subject=${encodeURIComponent('Contacto desde tu portfolio')}&body=${encodeURIComponent('Hola Juani, vi tu portfolio y...')}`,
        },
        { label: 'WhatsApp', value: `+${personal.whatsappInt}`, href: `https://wa.me/${personal.whatsappInt}` },
        { label: 'Ubicación', value: personal.location },
    ];

    return (
        <section className="mt-8 grid sm:grid-cols-3 gap-3" aria-label="contacto">
            {items.map((c) => {
                const isMailto = c.href?.startsWith('mailto:');
                return (
                    <div key={c.label} className="rounded-xl border border-neutral-200 p-3">
                        <div className="text-xs text-neutral-500">{c.label}</div>

                        {c.href ? (
                            <a
                                className="text-sm underline"
                                href={c.href}
                                {...(!isMailto && { target: '_blank', rel: 'noreferrer' })}
                            >
                                {c.value}
                            </a>
                        ) : (
                            <div className="text-sm">{c.value}</div>
                        )}

                        {/* Fallback opcional para Gmail si el mailto no abre en el equipo */}
                        {isMailto && (
                            <div className="text-[11px] text-neutral-500 mt-1">
                                <a
                                    className="underline"
                                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}&su=${encodeURIComponent('Contacto desde tu portfolio')}`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Abrir en Gmail
                                </a>
                            </div>
                        )}
                    </div>
                );
            })}
        </section>
    );
}
