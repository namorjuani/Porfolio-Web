import { personal } from '../data/personal';

export default function Hero() {
    return (
        <section className="text-center flex flex-col items-center gap-4 pt-6 pb-4">
            <div className="w-16 h-16 rounded-full bg-neutral-200" />
            <div>
                <h1 className="text-3xl font-semibold tracking-tight">{personal.name}</h1>
                <p className="text-neutral-600 mt-1">Frontend con React · Firebase · Interfaces claras y rápidas</p>
            </div>
            <div className="flex gap-2">
                <a className="text-sm px-3 py-1.5 rounded-lg bg-neutral-900 text-white" href="#proyectos">Ver Proyectos</a>
                <a className="text-sm px-3 py-1.5 rounded-lg border border-neutral-200 hover:bg-neutral-50"
                    href={personal.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="text-sm px-3 py-1.5 rounded-lg border border-neutral-200 hover:bg-neutral-50"
                    href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
        </section>
    );
}
