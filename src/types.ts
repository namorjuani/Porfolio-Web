export type Lang = 'es' | 'en';

/** Texto en ambos idiomas. */
export type Localized = Record<Lang, string>;

export type ProjectStatus = 'published' | 'inProgress' | 'private';

export type Project = {
    id: string;
    title: string;
    description: Localized;
    tech: string[];
    year?: number;

    // Media
    cover?: string;               // captura o screenshot (recomendado)
    logo?: string;                // logo centrado si no hay cover
    logoBg?: string;              // tailwind classes para fondo del logo (gradient, etc.)
    liveUrl?: string;             // dejar vacío si no hay URL pública confirmada
    liveLabel?: Localized;        // texto del botón (por defecto "Ver online" / "Visit")
    cvLinkLabel?: Localized;      // texto del link en el CV (por defecto, el dominio sin https://)
    useIframePreview?: boolean;   // intenta mostrar el live embebido (si el sitio lo permite)

    // Links / meta
    repoUrl?: string;             // sin repoUrl => se muestra "Repositorio privado"
    highlights?: Localized[];
    status?: ProjectStatus;
    availability?: Localized;     // dónde está disponible (App Store, piloto, etc.)
    note?: Localized;
};

export type ExperienceItem = {
    role: string;
    org: string;
    period: string;
    bullets: string[];
};

export type AiPractice = {
    title: string;
    text: string;
};
