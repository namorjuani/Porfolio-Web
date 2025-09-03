import type { Project } from '../types';

export default function ProjectCard({ p }: { p: Project }) {
  const handleOpenLive = () => {
    if (p.liveUrl) window.open(p.liveUrl, '_blank', 'noopener,noreferrer');
  };

  const onKey = (e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && p.liveUrl) {
      e.preventDefault();
      handleOpenLive();
    }
  };

  return (
    <article
      className={`group rounded-2xl border border-neutral-200 overflow-hidden bg-white shadow-sm transition
        ${p.liveUrl ? 'hover:shadow-md cursor-pointer' : 'opacity-90 cursor-not-allowed'}`}
      onClick={(e) => {
        // si clickeás botones internos, que no dispare el card
        const tag = (e.target as HTMLElement).tagName.toLowerCase();
        if (tag !== 'a' && tag !== 'button') handleOpenLive();
      }}
      role="link"
      tabIndex={0}
      onKeyDown={onKey}
      aria-label={`${p.title} — abrir demo`}
    >
      <div className="h-36 bg-neutral-100" />
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium">{p.title}</h3>
          <div className="flex items-center gap-1">
            {p.status && (
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 border border-neutral-200">
                {p.status}
              </span>
            )}
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 border border-neutral-200">Proyecto</span>
          </div>
        </div>

        <p className="text-sm text-neutral-600 mt-1 line-clamp-2">{p.description}</p>
        {p.note && <p className="text-[11px] text-neutral-500 mt-1">{p.note}</p>}

        <div className="flex flex-wrap gap-1 mt-3">
          {p.tech.map((t) => (
            <span key={t} className="text-[11px] px-2 py-0.5 rounded bg-neutral-100 border border-neutral-200">{t}</span>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          {p.repoUrl ? (
            <a
              className="text-sm px-3 py-1.5 rounded-lg border border-neutral-200 hover:bg-neutral-50"
              href={p.repoUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              GitHub
            </a>
          ) : (
            <button
              className="text-sm px-3 py-1.5 rounded-lg border border-neutral-200 text-neutral-500"
              onClick={(e) => e.stopPropagation()}
              title="Repositorio privado"
            >
              Repo privado
            </button>
          )}

          {p.liveUrl ? (
            <a
              className="text-sm px-3 py-1.5 rounded-lg bg-neutral-900 text-white"
              href={p.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              Live
            </a>
          ) : (
            <button
              className="text-sm px-3 py-1.5 rounded-lg bg-neutral-200 text-neutral-600"
              onClick={(e) => e.stopPropagation()}
              title="Próximamente"
            >
              Próximamente
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
