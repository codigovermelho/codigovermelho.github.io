export default function Newsletter() {
  return (
    <div className="bg-bg-surface border border-border-light rounded-2xl p-10 md:p-16 text-center max-w-4xl mx-auto">
      <h3 className="text-2xl font-bold mb-3 tracking-tight text-text-primary">Acompanhe semanalmente</h3>
      <p className="text-text-secondary text-sm max-w-lg mx-auto mb-8 leading-relaxed">
        Receba novos artigos — sobre código, cultura, luta e emancipação — diretamente no seu e-mail. Sem spam, apenas conteúdo.
      </p>
      <form className="flex flex-col sm:flex-row justify-center gap-3" onSubmit={(e) => e.preventDefault()}>
        <input
          type="email"
          placeholder="seu@email.com"
          className="px-4 py-3 bg-bg-primary border border-border-light rounded-md text-sm focus:outline-hidden focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all min-w-[280px]"
          required
        />
        <button
          type="submit"
          className="bg-accent hover:bg-accent-hover text-white px-8 py-3 rounded-md font-medium text-sm transition-all"
        >
          Inscrever-se
        </button>
      </form>
    </div>
  );
}
