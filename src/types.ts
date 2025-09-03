export type Project = {
    id: string;
    title: string;
    description: string;
    tech: ("React" | "TypeScript" | "CSS" | "Firebase" | "Git" | string)[];
    year: number;
    cover?: string;
    liveUrl?: string;    // demo pública (aunque el repo sea privado)
    repoUrl?: string;    // puede estar vacío si es privado
    highlights?: string[];
    status?: "Publicado" | "En progreso" | "Privado";
    note?: string;       // e.g. "Demo pública, repo privado"
};
