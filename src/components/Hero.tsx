import { useEffect, useState } from "react";
import { motion } from "motion/react";
import RotatingContent from "./RotatingContent";
import RotatingBadge from "./RotatingBadge";

const BADGE_WORDS = [
  "Tecnologia",
  "Código",
  "Software",
  "Disputa",
  "Cultura",
  "Ética",
  "Autonomia",
  "Trabalho",
  "Classe",
  "Organização",
  "Consciência",
  "Liberdade",
  "Autogestão",
  "Coletivo",
];

const generateRandomBadge = () => {
  const shuffled = [...BADGE_WORDS];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, 3).join(" · ");
};

const BADGE_ITEMS = [
  "Tecnologia · Luta · Emancipação",
  "Código · Cultura · Dignidade",
  "Software · Ética · Autonomia",
];

const H1_ITEMS = [
  <>Código que não devolve tempo pra quem trabalha, é só distração. <br className="hidden md:block" /> Por isso este espaço existe.</>,
  <>A tecnologia não é neutra.<br className="hidden md:block" /> Em um mundo orientado pela lógica do lucro, você é o produto.</>,
  <>O software é o novo campo de batalha.<br className="hidden md:block" /> Conhecimento técnico com consciência de classe.<br className="hidden md:block" /> Para quem constrói o mundo através do trabalho.</>,
];

const P_ITEMS = [
  "Um espaço onde técnica e consciência caminham juntas. Aqui compartilho o que tenho aprendido sobre programação, o mundo do trabalho e a defesa de uma tecnologia para quem constrói a sociedade.",
  "Explorando a interseção entre engenharia de software e justiça social. Documentando ferramentas, processos e reflexões.",
  "Do código à cultura, da automação à ética. Um caderno de experimentos para desenvolvedores que buscam ir além da técnica e entender o impacto do seu trabalho.",
];

export default function Hero() {
  const [badgeKey, setBadgeKey] = useState(0);
  const [badgeItems, setBadgeItems] = useState(() => [
    generateRandomBadge(),
    generateRandomBadge(),
    generateRandomBadge(),
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBadgeItems([
        generateRandomBadge(),
        generateRandomBadge(),
        generateRandomBadge(),
      ]);
      setBadgeKey(prev => prev + 1);
    }, 18000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <RotatingBadge
            words={BADGE_WORDS}
            className="text-xs font-medium uppercase tracking-widest text-accent mb-4 block"
            interval={6000}
          />

          <RotatingContent
            items={H1_ITEMS}
            className="text-4xl md:text-6xl font-bold tracking-tight text-text-primary leading-tight mb-6"
            interval={12000}
          />

          <RotatingContent
            items={P_ITEMS}
            className="text-lg md:text-xl text-text-secondary max-w-2xl mb-10 leading-relaxed"
            interval={15000}
          />

          <div className="flex flex-wrap gap-4">
            <a
              href="#tecnologia"
              className="bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-md font-medium transition-all transform hover:-translate-y-1"
            >
              Explorar conteúdo →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
