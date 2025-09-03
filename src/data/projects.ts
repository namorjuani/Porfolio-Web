import type { Project } from '../types';



export const projects: Project[] = [
{
id: 'ecommerce-builder',
title: 'Ecommerce Web (MVP)',
description: 'Creador de tiendas con checkout, panel admin y personalización visual.',
tech: ['React', 'TypeScript', 'Firebase', 'CSS'],
year: 2025,
liveUrl: 'https://ecommerceweb-d77ed.web.app/',
repoUrl: 'https://github.com/namorjuani/ecommerce',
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
id: 'namorbet',
title: 'NamorBet (Prototipo)',
description: 'Prototipo de apuestas para CS:GO2 con diseño de salas y dashboard.',
tech: ['React', 'API'],
year: 2023,
liveUrl: '',
repoUrl: '',
highlights: [
'Diseño de componentes para salas y apuestas',
'Integración Faceit (borrador)',
'Enfoque en UX y tableros',
],
},
];