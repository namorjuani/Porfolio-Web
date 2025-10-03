import Header from './components/Header';
import Hero from './components/Hero';
import SkillChip from './components/SkillChip';
import ProjectCard from './components/ProjectCard';
import ContactBar from './components/ContactBar';
import Footer from './components/Footer';
import { projects } from './data/projects';


export default function App() {
    const skills = ['React', 'TypeScript', 'CSS', 'Firebase', 'Git'];


    return (
        <div className="min-h-screen w-full bg-gradient-to-b from-surface to-white">
            <main className="mx-auto w-full max-w-5xl px-4 py-8">
                <Header />
                <Hero />


                <section id="skills" className="mt-6">
                    <h2 className="text-sm font-semibold tracking-wide text-neutral-800 mb-3">Skills</h2>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((s) => (
                            <SkillChip key={s} label={s} />
                        ))}
                    </div>
                </section>


                <section id="proyectos" className="mt-8">
                    <div className="flex items-baseline justify-between">
                        <h2 className="text-sm font-semibold tracking-wide text-neutral-800 mb-3">Proyectos</h2>
                        
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4">
                        {projects.map((p) => (
                            <ProjectCard key={p.id} p={p} />
                        ))}
                    </div>
                </section>


                <section id="sobre-mi" className="mt-8">
                    <h2 className="text-sm font-semibold tracking-wide text-neutral-800 mb-3">Sobre mí</h2>
                    <p className="text-sm text-neutral-700">
                        Soy desarrollador frontend junior orientado a React. Estoy construyendo proyectos reales
                        (Ecommerce Web, app de planes mobile) y sigo aprendiendo TypeScript y buenas prácticas.
                        No tengo experiencia laboral formal todavía; valoro la claridad del código, la accesibilidad
                        y el rendimiento. Utilizo ChatGPT Plus como asistente para iterar más rápido, pero puedo
                        explicar mis decisiones técnicas sin depender de la herramienta.
                    </p>
                    <p className="text-sm text-neutral-700 mt-2">
                        Nivel de inglés: lectura técnica básica (en proceso de mejora).
                    </p>
                </section>



                <ContactBar />
                <Footer />
            </main>
        </div>
    );
}