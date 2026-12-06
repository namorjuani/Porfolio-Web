import Header from './components/Header';
import Hero from './components/Hero';
import SkillChip from './components/SkillChip';
import ProjectCard from './components/ProjectCard';
import ContactBar from './components/ContactBar';
import Footer from './components/Footer';
import Section from './components/Section';
import Experience from './components/Experience';
import AiWorkflow from './components/AiWorkflow';
import CV from './pages/CV';
import { projects, previousProjects } from './data/projects';
import { useLang } from './i18n/context';
import { usePath } from './router';

function Home() {
    const { t } = useLang();

    return (
        <>
            <Hero />

            <Section id="skills" title={t.skillsTitle}>
                <div className="flex flex-wrap gap-2">
                    {t.skills.map((s) => (
                        <SkillChip key={s} label={s} />
                    ))}
                </div>
            </Section>

            <Experience />

            <Section id="proyectos" title={t.projects.title}>
                <p className="text-sm text-neutral-600 -mt-1 mb-4">{t.projects.intro}</p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {projects.map((p) => (
                        <ProjectCard key={p.id} p={p} />
                    ))}
                </div>

                <h3 className="text-xs font-semibold tracking-wide text-neutral-600 mt-8 mb-3">{t.projects.previousTitle}</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                    {previousProjects.map((p) => (
                        <ProjectCard key={p.id} p={p} compact />
                    ))}
                </div>
            </Section>

            <Section id="sobre-mi" title={t.about.title}>
                <div className="space-y-2 text-sm text-neutral-700 leading-relaxed max-w-3xl">
                    {t.about.paragraphs.map((para) => (
                        <p key={para}>{para}</p>
                    ))}
                    <p>{t.about.english}</p>
                </div>
            </Section>

            <AiWorkflow />

            <ContactBar />
        </>
    );
}

export default function App() {
    const path = usePath();

    return (
        <div className="min-h-screen w-full bg-gradient-to-b from-surface to-white print:bg-white">
            <Header />
            <main className="mx-auto w-full max-w-5xl px-4 py-8 print:p-0 print:max-w-none">
                {path === '/cv' ? <CV /> : <Home />}
                <Footer />
            </main>
        </div>
    );
}
