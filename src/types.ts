export type Project = {
    id: string;
    title: string;
    description: string;
    tech: ("React" | "TypeScript" | "CSS" | "Firebase" | "Git" | string)[];
    year: number;

    // Media
    cover?: string;               // captura o screenshot (recomendado)
    logo?: string;                // logo centrado si no hay cover
    logoBg?: string;              // tailwind classes para fondo del logo (gradient, etc.)
    liveUrl?: string;
    useIframePreview?: boolean;   // intenta mostrar el live embebido (si el sitio lo permite)

    // Links / meta
    repoUrl?: string;
    highlights?: string[];
    status?: "Publicado" | "En progreso" | "Privado";
    note?: string;
};
