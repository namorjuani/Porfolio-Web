export default function CV() {
return (
<section className="max-w-3xl mx-auto">
<h1 className="text-2xl font-semibold">Currículum</h1>
<p className="text-neutral-600 mt-1">Resumen técnico y proyectos.</p>


<h2 className="mt-6 font-semibold">Resumen</h2>
<p className="text-sm mt-1">Frontend React con foco en UX, rendimiento y código mantenible. Experiencia en Firebase, TypeScript básico y CSS. Construí un MVP de creador de tiendas, un panel para lavadero y un prototipo de plataforma de gaming.</p>


<h2 className="mt-4 font-semibold">Skills</h2>
<ul className="text-sm list-disc pl-5 space-y-1">
<li>React, Hooks, Componentes reutilizables</li>
<li>TypeScript (tipado de props y datos)</li>
<li>CSS/Tailwind, Responsive, Accesibilidad</li>
<li>Firebase (Hosting, Firestore, Auth básico)</li>
<li>Git y despliegue (Firebase/Vercel)</li>
</ul>


<h2 className="mt-4 font-semibold">Proyectos</h2>
<ul className="text-sm list-disc pl-5 space-y-2">
<li><b>Ecommerce Builder (MVP)</b> — Creador de tiendas: checkout, panel admin, personalización. <i>React + TS + Firebase</i>.</li>
<li><b>Lavadero Artesanal</b> — Registro semanal y resúmenes por lavador. <i>React + CSS</i>.</li>
<li><b>NamorBet (Prototipo)</b> — Salas y dashboard para gaming. <i>React + API</i>.</li>
</ul>


<h2 className="mt-4 font-semibold">Educación</h2>
<p className="text-sm">Coderhouse — Curso de Frontend (2023 aprox.)</p>


<h2 className="mt-4 font-semibold">Contacto</h2>
<p className="text-sm">Email: juanignacio@example.com — Río Negro, AR</p>


<a className="inline-block mt-6 text-sm px-3 py-1.5 rounded-lg border border-neutral-200 hover:bg-neutral-50" href="/cv-juan-ignacio.pdf" target="_blank">Descargar PDF</a>
</section>
);
}