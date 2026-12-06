import type { ReactNode } from 'react';

export default function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
    return (
        <section id={id} className="mt-10 scroll-mt-20">
            <h2 className="text-sm font-semibold tracking-wide text-neutral-800 mb-3">{title}</h2>
            {children}
        </section>
    );
}
