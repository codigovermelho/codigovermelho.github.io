export default function ProjectShowcase() {
  return (
    <div className="bg-bg-surface border border-border-light rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="flex-1">
        <span className="inline-block bg-accent-soft text-accent text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
          Projeto em destaque
        </span>
        <h3 className="text-2xl font-bold mb-4 tracking-tight text-text-primary">project-template</h3>
        <p className="text-text-secondary leading-relaxed mb-6 max-w-xl">
          Descrição, contribuições, tecnologias, colaboradores e comunidade.
        </p>
        <a href="#" className="text-sm font-semibold text-accent hover:underline">
          Ver repositório →
        </a>
      </div>
      <div className="flex flex-wrap gap-4">
        <a href="#" className="px-6 py-3 border border-border-light rounded-md text-sm font-medium hover:border-accent hover:text-accent transition-all">
          Como contribuir
        </a>
        <a href="#" className="px-6 py-3 border border-border-light rounded-md text-sm font-medium hover:border-accent hover:text-accent transition-all">
          Discord da comunidade
        </a>
      </div>
    </div>
  );
}
