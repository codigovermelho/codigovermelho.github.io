/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";
import Card from "./components/Card";
import Manifesto from "./components/Manifesto";
import ProjectShowcase from "./components/ProjectShowcase";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import { TECNOLOGIA_CARDS, CULTURA_CARDS, RECENTES_CARDS } from "./constants";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
        <Hero />

        <Section
          id="tecnologia"
          subhead={["Algoritimo", "Engenharia", "Prática"]}
          title={["Engenharia de software em construção", "Desenvolvimento com propósito", "Código que importa"]}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TECNOLOGIA_CARDS.map((card, idx) => (
              <Card key={idx} {...card} />
            ))}
          </div>
        </Section>

        <Section
          id="cultura"
          subhead={["Além do código", "Cultura & Disputa", "Interseções"]}
          title={["Outros interesses que movem o pensamento", "A vida além das telas", "Conexões necessárias"]}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CULTURA_CARDS.map((card, idx) => (
              <Card key={idx} {...card} />
            ))}
          </div>
        </Section>

        <Section id="sobre" subhead="Sobre" title="Por que Código Vermelho">
          <Manifesto />
        </Section>

        {/* <Section id="projetos" subhead="Open source" title="Construção coletiva, horizontalidade">
          <ProjectShowcase />
        </Section> */}

        <Section subhead="Recentes" title="Últimas publicações">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RECENTES_CARDS.map((card, idx) => (
              <Card key={idx} {...card} />
            ))}
          </div>
        </Section>

        <Section id="newsletter" subhead="Acompanhe" title="Fique por dentro">
          <Newsletter />
        </Section>
      </main>

      <Footer />
    </div>
  );
}
