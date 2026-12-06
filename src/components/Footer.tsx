import { personal } from '../data/personal';

export default function Footer() {
    return (
        <footer className="no-print py-6 text-xs text-neutral-500">
            © {new Date().getFullYear()} {personal.name}
        </footer>
    );
}
