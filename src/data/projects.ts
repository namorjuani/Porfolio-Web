import type { Project } from '../types';

/** Proyectos principales: productos propios publicados. */
export const projects: Project[] = [
    {
        id: 'together-plans',
        title: 'Together Plans',
        description: {
            es: 'App social para crear planes y actividades, y sumarte a los de gente cercana.',
            en: 'Social app to create plans and activities, and join the ones happening near you.',
        },
        tech: ['React Native', 'Expo', 'TypeScript', 'Firebase Auth', 'Firestore', 'Cloud Functions', 'Google Maps'],
        status: 'published',
        availability: {
            es: 'En App Store (iOS) · Android en testing',
            en: 'Live on the App Store (iOS) · Android in testing',
        },
        liveUrl: 'https://apps.apple.com/us/app/together-plans/id6758372382',
        liveLabel: { es: 'Ver en App Store', en: 'View on App Store' },
        cvLinkLabel: { es: 'Ver en App Store', en: 'View on App Store' },
        highlights: [
            { es: 'Match y likes entre usuarios', en: 'Matching and likes between users' },
            { es: 'Cloud Functions y reglas de seguridad de Firestore', en: 'Cloud Functions and Firestore security rules' },
            { es: 'Sincronización por distancia con Google Maps', en: 'Distance-based discovery with Google Maps' },
            { es: 'Panel de administración propio', en: 'Custom admin dashboard' },
            {
                es: 'Campañas en TikTok e Instagram (ES/EN) con contenido generado con IA',
                en: 'TikTok and Instagram campaigns (ES/EN) with AI-generated content',
            },
        ],
    },
    {
        id: 'acceso-ya',
        title: 'Acceso Ya',
        description: {
            es: 'Control de accesos y gestión para barrios privados, multi-barrio.',
            en: 'Access control and management platform for gated communities, built multi-tenant.',
        },
        tech: [
            'React Native', 'Expo (web)', 'Expo Router', 'TypeScript',
            'Firebase Auth (Google)', 'Firestore', 'Storage', 'Cloud Functions', 'Hosting', 'Mercado Pago',
        ],
        status: 'published',
        availability: {
            es: 'Piloto real en un barrio de General Roca',
            en: 'Live pilot in a gated community in General Roca, Argentina',
        },
        liveUrl: 'https://accesoya.pro',
        highlights: [
            {
                es: 'Roles propietario, seguridad y administrador, con alta por invitación o aprobación',
                en: 'Owner, security and admin roles with invite- or approval-based onboarding',
            },
            { es: 'Invitados, paquetería y botón de emergencia', en: 'Guest passes, package tracking and an emergency button' },
            { es: 'Feed de avisos con fotos, comentarios y reacciones', en: 'Announcements feed with photos, comments and reactions' },
            { es: 'Directorio público de barrios con buscador', en: 'Public, searchable directory of communities' },
            { es: 'Un mismo usuario en varios barrios', en: 'One account across multiple communities' },
            { es: 'Suscripción mensual del barrio cobrada con Mercado Pago', en: 'Monthly community subscription billed through Mercado Pago' },
        ],
    },
    {
        id: 'torneogg',
        title: 'TorneoGG',
        description: {
            es: 'Plataforma de torneos gaming con inscripción paga y premios.',
            en: 'Gaming tournament platform with paid entry and cash prizes.',
        },
        tech: ['React', 'TypeScript', 'Firebase', 'Mercado Pago'],
        status: 'published',
        liveUrl: 'https://torneogg.com',
        liveLabel: { es: 'Ver sitio', en: 'Visit site' },
        highlights: [
            { es: 'Torneos multi-juego con pozo de premios en ARS', en: 'Multi-game tournaments with prize pools in ARS' },
            {
                es: 'Cobro de inscripciones y pago automático de premios con Mercado Pago',
                en: 'Automated entry-fee collection and prize payouts via Mercado Pago',
            },
        ],
    },
];

/** Proyectos anteriores (tarjetas compactas). */
export const previousProjects: Project[] = [
    {
        id: 'ecommerce-builder',
        title: 'Ecommerce Web (MVP)',
        description: {
            es: 'Creador de tiendas con checkout, panel admin y personalización visual.',
            en: 'Online store builder with checkout, admin panel and visual customization.',
        },
        tech: ['React', 'TypeScript', 'Firebase', 'CSS'],
        year: 2025,
        liveUrl: 'https://ecommerceweb-d77ed.web.app/',
        note: { es: 'Demo pública', en: 'Public demo' },
        highlights: [
            { es: 'Arquitectura escalable para múltiples tiendas', en: 'Scalable multi-store architecture' },
            { es: 'Persistencia en Firestore y reglas de seguridad', en: 'Firestore persistence and security rules' },
            { es: 'Optimización de render y lazy loading de imágenes', en: 'Render optimization and lazy-loaded images' },
        ],
    },
    {
        id: 'lavadero-artesanal',
        title: 'Lavadero Artesanal',
        description: {
            es: 'Panel admin + registro semanal de lavados y resúmenes por lavador.',
            en: 'Admin panel with weekly wash logs and per-worker summaries for a car wash.',
        },
        tech: ['React', 'CSS', 'LocalStorage'],
        year: 2024,
        liveUrl: 'https://appremotalavaderoartesanal.netlify.app/',
        repoUrl: 'https://github.com/namorjuani/applavaderoartesanalconfirestore',
        highlights: [
            { es: 'UI mobile-first para operarios', en: 'Mobile-first UI for staff' },
            { es: 'Resumen por semana y por lavador', en: 'Weekly and per-worker summaries' },
            { es: 'Componentes reutilizables y accesibles', en: 'Reusable, accessible components' },
        ],
    },
];
