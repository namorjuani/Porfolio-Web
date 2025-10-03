import type { Project } from '../types';



export const projects: Project[] = [
    {
        id: 'ecommerce-builder',
        title: 'Ecommerce Web (MVP)',
        description: 'Creador de tiendas con checkout, panel admin y personalización visual.',
        tech: ['React', 'TypeScript', 'Firebase', 'CSS'],
        year: 2025,
        liveUrl: 'https://ecommerceweb-d77ed.web.app/',
        note: 'Demo pública; Proyecto privado',
        highlights: [
            'Arquitectura escalable para múltiples tiendas',
            'Persistencia en Firestore y reglas de seguridad',
            'Optimización de render y lazy loading de imágenes',
        ],
    },
    {
        id: 'lavadero-artesanal',
        title: 'Lavadero Artesanal',
        description: 'Panel admin + registro semanal de lavados y resúmenes por lavador.',
        tech: ['React', 'CSS', 'LocalStorage'],
        year: 2024,
        liveUrl: 'https://appremotalavaderoartesanal.netlify.app/',
        repoUrl: 'https://github.com/namorjuani/applavaderoartesanalconfirestore',
        highlights: [
            'UI mobile‑first para operarios',
            'Resumen por semana y por lavador',
            'Componentes reutilizables y accesibles',
        ],
    },
    {
        id: 'app-planes-mobile',
        title: 'App de Planes (mobile)',
        description: 'App de citas/planes con estados (lo que hace la gente). MVP en progreso.',
        tech: ['React', 'Next.js', 'TypeScript'], // podés sumar 'Capacitor' o 'Expo' si aplica
        year: 2025,
        liveUrl: '', // ← demo pública (web) para mostrar avance
        // repoUrl: '',                        // ← dejar vacío si el repo es PRIVADO
        status: 'En progreso',
        note: 'Demo pública; repositorio privado',
        highlights: [
            'Feed de estados/planes y match estilo Tinder',
            'Filtros por intereses, categoría y ubicación',
            'Planes de pago (suscripciones) — en diseño',
        ],
    }
];