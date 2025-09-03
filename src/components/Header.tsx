import { personal } from '../data/personal';

export default function Header() {
    return (
        <header className="flex items-center justify-between py-4">
            <div className="font-semibold tracking-tight">JIN</div>
            <nav className="hidden sm:flex gap-6 text-sm text-neutral-600">
                <a href="#proyectos" className="hover:text-black">Proyectos</a>
                <a href="#sobre-mi" className="hover:text-black">Sobre mí</a>
                <a href={personal.cvPdf} className="hover:text-black" target="_blank" rel="noreferrer">CV</a>
            </nav>
            <div className="flex gap-2">
                <a className="text-sm px-3 py-1.5 rounded-full border border-neutral-200 hover:bg-neutral-50"
                    href={`mailto:${personal.email}?subject=Contacto%20Portfolio%20${encodeURIComponent(personal.name)}`}>
                    Email
                </a>
                <a className="text-sm px-3 py-1.5 rounded-full border border-neutral-200 hover:bg-neutral-50"
                    href={`https://wa.me/${personal.whatsappInt}?text=Hola%20Juan%20Ignacio,%20vi%20tu%20portfolio`}
                    target="_blank" rel="noreferrer">
                    WhatsApp
                </a>
            </div>
        </header>
    );
}
