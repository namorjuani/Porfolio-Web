import type { AiPractice, ExperienceItem, Lang, ProjectStatus } from '../types';

const es = {
    meta: {
        title: 'Juan Ignacio Namor — Desarrollador React / React Native',
        description:
            'Desarrollador Full Stack (React, React Native, Firebase). Construí y publiqué de punta a punta Together Plans, Acceso Ya y TorneoGG trabajando con agentes de IA.',
    },
    nav: {
        experience: 'Experiencia',
        projects: 'Proyectos',
        about: 'Sobre mí',
        ai: 'IA',
        cv: 'CV',
        home: 'Inicio',
        langLabel: 'Idioma',
    },
    contactMsg: {
        whatsapp: 'Hola Juan Ignacio, vi tu portfolio',
        emailSubject: 'Contacto desde tu portfolio',
        emailBody: 'Hola Juani, vi tu portfolio y...',
    },
    hero: {
        badge: 'Disponible para trabajar',
        tagline:
            'Construí y publiqué productos propios de punta a punta —app en App Store, sistema para barrios privados y plataforma de torneos con pagos— trabajando con agentes de IA.',
        viewProjects: 'Ver proyectos',
        viewCv: 'Ver CV',
        photoAlt: 'Foto de',
    },
    skillsTitle: 'Skills',
    skills: [
        'React',
        'React Native',
        'Expo',
        'TypeScript',
        'JavaScript',
        'Next.js',
        'Tailwind CSS',
        'Firebase (Auth, Firestore, Cloud Functions, Hosting)',
        'Mercado Pago API',
        'Git / GitHub',
        'Desarrollo con agentes de IA (Claude Code)',
        'Publicación en App Store / Google Play',
    ],
    experience: {
        title: 'Experiencia',
        items: [
            {
                role: 'Desarrollador independiente / Fundador',
                org: 'Proyectos propios',
                period: '2024 – actualidad',
                bullets: [
                    'Desarrollo y lanzamiento de Together Plans (App Store), Acceso Ya (piloto en un barrio real) y TorneoGG, de punta a punta y trabajando con agentes de IA.',
                    'Integración de pagos con Mercado Pago: inscripciones, pago automático de premios y suscripciones.',
                    'Campañas pagas en TikTok e Instagram con contenido producido con IA.',
                ],
            },
            {
                role: 'Producción de video con IA',
                org: 'Freelance',
                period: '2026',
                bullets: ['Videos publicitarios para clientes con herramientas de IA generativa (imagen, video y voz).'],
            },
        ] as ExperienceItem[],
    },
    projects: {
        title: 'Proyectos',
        intro: 'Productos propios que diseñé, construí, publiqué y mantengo, trabajando con agentes de IA.',
        previousTitle: 'Proyectos anteriores',
        status: { published: 'Publicado', inProgress: 'En progreso', private: 'Privado' } as Record<ProjectStatus, string>,
        privateRepo: 'Repositorio privado',
        live: 'Ver online',
        openDemo: 'abrir demo',
        coverAlt: 'Portada de',
        logoAlt: 'Logo de',
        previewLabel: 'Vista previa de',
    },
    about: {
        title: 'Sobre mí',
        paragraphs: [
            'Soy desarrollador full stack autodidacta, formado en Coderhouse. Construí y publiqué de punta a punta productos propios: una app social en el App Store, un sistema de control de accesos para barrios privados que ya usan vecinos y guardias reales, y una plataforma de torneos con cobros y premios automáticos.',
            'Me ocupo de todo el ciclo: producto, desarrollo, deploy, pagos y marketing. Trabajo con agentes de IA (Claude Code) para iterar rápido, pero la arquitectura y las decisiones técnicas las defino yo.',
        ],
        english: 'Inglés: básico, en aprendizaje.',
    },
    ai: {
        title: 'Cómo construyo con IA',
        items: [
            {
                title: 'Claude Code, todos los días',
                text: 'Es mi herramienta principal de desarrollo. La uso a diario desde la PC y también desde el celular con Remote Control, así el trabajo sigue avanzando lejos del escritorio.',
            },
            {
                title: 'Planificar separado de ejecutar',
                text: 'Uso Claude (chat) para diagnosticar bugs, definir el alcance y escribir los prompts que después ejecuta Claude Code.',
            },
            {
                title: 'Fases con checkpoints',
                text: 'Construyo por fases y pruebo cada checkpoint contra la base de datos real (Firestore) antes de avanzar.',
            },
            {
                title: 'Consola a mano, código con el agente',
                text: 'La configuración de consola (Firebase, OAuth, deploys) la hago yo y el agente se encarga del código: así optimizo costos y mantengo el control de lo sensible.',
            },
            {
                title: 'Elegí la herramienta probando',
                text: 'Comparé Cursor con Claude Code y me quedé con Claude Code.',
            },
            {
                title: 'IA para contenido',
                text: 'NanoBanana (imagen), Kling, Seedance y Higgsfield (video), ElevenLabs (voz) y CapCut para la edición.',
            },
        ] as AiPractice[],
        result:
            'Resultado: 3 productos terminados — Together Plans en el App Store, Acceso Ya con un piloto real y TorneoGG con pagos automáticos.',
    },
    contact: {
        label: 'Contacto',
        email: 'Email',
        whatsapp: 'WhatsApp',
        instagram: 'Instagram',
        location: 'Ubicación',
    },
    cv: {
        heading: 'Currículum',
        print: 'Imprimir / Guardar PDF',
        summary: 'Resumen',
        experience: 'Experiencia',
        projects: 'Proyectos',
        previousProjects: 'Proyectos anteriores',
        skills: 'Skills',
        ai: 'Cómo construyo con IA',
        education: 'Educación',
        educationItem: 'Coderhouse — Desarrollo Frontend',
        languages: 'Idiomas',
        languagesItem: 'Español: nativo · Inglés: básico, en aprendizaje',
        contact: 'Contacto',
    },
};

export type Dict = typeof es;

const en: Dict = {
    meta: {
        title: 'Juan Ignacio Namor — React / React Native Developer',
        description:
            'AI-native Full Stack Developer (React, React Native, Firebase). Shipped Together Plans, Acceso Ya and TorneoGG to production end-to-end using AI coding agents.',
    },
    nav: {
        experience: 'Experience',
        projects: 'Projects',
        about: 'About',
        ai: 'AI',
        cv: 'Resume',
        home: 'Home',
        langLabel: 'Language',
    },
    contactMsg: {
        whatsapp: 'Hi Juan Ignacio, I saw your portfolio',
        emailSubject: 'Reaching out from your portfolio',
        emailBody: 'Hi Juan Ignacio, I saw your portfolio and...',
    },
    hero: {
        badge: 'Open to work',
        tagline:
            'I’ve shipped production apps end-to-end using AI coding agents — a social app on the App Store, an access-control system for gated communities, and a tournament platform with automated payments.',
        viewProjects: 'View projects',
        viewCv: 'View resume',
        photoAlt: 'Photo of',
    },
    skillsTitle: 'Skills',
    skills: [
        'React',
        'React Native',
        'Expo',
        'TypeScript',
        'JavaScript',
        'Next.js',
        'Tailwind CSS',
        'Firebase (Auth, Firestore, Cloud Functions, Hosting)',
        'Mercado Pago API',
        'Git / GitHub',
        'AI agent–driven development (Claude Code)',
        'App Store / Google Play publishing',
    ],
    experience: {
        title: 'Experience',
        items: [
            {
                role: 'Independent Developer / Founder',
                org: 'Own products',
                period: '2024 – present',
                bullets: [
                    'Shipped production apps end-to-end using AI coding agents: Together Plans (App Store), Acceso Ya (live pilot in a gated community) and TorneoGG.',
                    'Integrated Mercado Pago payments: entry fees, automated prize payouts and subscriptions.',
                    'Ran paid TikTok and Instagram campaigns with AI-generated creative.',
                ],
            },
            {
                role: 'AI Video Producer',
                org: 'Freelance',
                period: '2026',
                bullets: ['Produced ad videos for clients using generative AI tools for image, video and voice.'],
            },
        ],
    },
    projects: {
        title: 'Projects',
        intro: 'Production apps I’ve shipped end-to-end using AI coding agents — product, code, deployment, payments and marketing.',
        previousTitle: 'Earlier projects',
        status: { published: 'Live', inProgress: 'In progress', private: 'Private' },
        privateRepo: 'Private repository',
        live: 'Visit',
        openDemo: 'open demo',
        coverAlt: 'Cover of',
        logoAlt: 'Logo of',
        previewLabel: 'Preview of',
    },
    about: {
        title: 'About',
        paragraphs: [
            'I’m a self-taught full stack developer, trained at Coderhouse. I’ve shipped my own products end-to-end: a social app live on the App Store, an access-control system for gated communities used by real residents and security staff, and a tournament platform with automated payments and payouts.',
            'I own the whole cycle — product, development, deployment, payments and marketing. I work with AI coding agents (Claude Code) to iterate fast, while the architecture and technical decisions are mine.',
        ],
        english: 'English: basic, actively learning.',
    },
    ai: {
        title: 'How I build with AI',
        items: [
            {
                title: 'Claude Code, every day',
                text: 'My main development tool. I use it daily at my desk and remotely from my phone via Remote Control, so work keeps moving when I’m away from the computer.',
            },
            {
                title: 'Planning separate from execution',
                text: 'I use Claude chat to diagnose bugs, define scope and write the prompts that Claude Code then executes.',
            },
            {
                title: 'Phases and checkpoints',
                text: 'I build in phases and test every checkpoint against the real database (Firestore) before moving on.',
            },
            {
                title: 'Console by hand, code by agent',
                text: 'I handle console setup (Firebase, OAuth, deploys) myself and let the agent write the code — it keeps costs down and sensitive configuration under my control.',
            },
            {
                title: 'Tested before choosing',
                text: 'I compared Cursor and Claude Code head to head and chose Claude Code.',
            },
            {
                title: 'AI for content',
                text: 'NanoBanana for images, Kling, Seedance and Higgsfield for video, ElevenLabs for voice, and CapCut for editing.',
            },
        ],
        result:
            'The result: three shipped products — Together Plans on the App Store, Acceso Ya running a live pilot, and TorneoGG with automated payments.',
    },
    contact: {
        label: 'Contact',
        email: 'Email',
        whatsapp: 'WhatsApp',
        instagram: 'Instagram',
        location: 'Location',
    },
    cv: {
        heading: 'Resume',
        print: 'Print / Save as PDF',
        summary: 'Summary',
        experience: 'Experience',
        projects: 'Projects',
        previousProjects: 'Earlier projects',
        skills: 'Skills',
        ai: 'How I build with AI',
        education: 'Education',
        educationItem: 'Coderhouse — Frontend Development',
        languages: 'Languages',
        languagesItem: 'Spanish: native · English: basic, actively learning',
        contact: 'Contact',
    },
};

export const translations: Record<Lang, Dict> = { es, en };
