export default function Footer() {
  return (
    <footer className="py-16 border-t border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-xs text-text-tertiary space-y-4">
          <p>Código Vermelho · Tecnologia com consciência de classe</p>
          <div className="flex justify-center gap-6">
            {["GitHub", "YouTube", "X"].map((item) => (
              <a key={item} href="#" className="hover:text-accent transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
