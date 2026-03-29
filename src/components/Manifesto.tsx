import { motion } from "motion/react";
import RotatingContent from "./RotatingContent";

const QUOTE_ITEMS = [
  <>
    “O colonialismo digital não é apenas a imposição de tecnologias, mas a reprodução de relações de poder que subalternizam saberes e corpos.”
    <br />
    <span className="text-sm font-normal not-italic text-text-tertiary">— Deivison Faustino e Walter Lippold, <em>Colonialismo digital: por uma crítica hacker-fanoniana</em></span>
  </>,
  <>
    “A tecnologia não é neutra. Ela carrega em si as marcas da sociedade que a produz.”
    <br />
    <span className="text-sm font-normal not-italic text-text-tertiary">— Virginia Eubanks, <em>Automating Inequality</em></span>
  </>,
  <>
    “O software livre é uma questão de liberdade, não de preço. Liberdade de cooperar, de compartilhar, de modificar.”
    <br />
    <span className="text-sm font-normal not-italic text-text-tertiary">— Richard Stallman, fundador do movimento software livre</span>
  </>,
  <>
    “O oposto da precarização não é a estabilidade, mas a autonomia sobre o próprio trabalho.”
    <br />
    <span className="text-sm font-normal not-italic text-text-tertiary">— Ricardo Antunes, <em>O Privilégio da Servidão</em></span>
  </>,
  <>
    “A luta de classes também se trava no campo da tecnologia: quem controla os algoritmos, controla o trabalho.”
    <br />
    <span className="text-sm font-normal not-italic text-text-tertiary">— Nick Srnicek, <em>Platform Capitalism</em></span>
  </>,
];

export default function Manifesto() {
  return (
    <div className="space-y-12">
      <div className="bg-bg-surface border-l-4 border-accent p-8 rounded-r-lg shadow-sm">
        <div className="space-y-4 text-text-secondary leading-relaxed">
          <p>
            A indústria de software está cheia de ruído, fórmulas prontas e promessas vazias. Criei este espaço como um <strong className="text-text-primary font-semibold">caderno de descobertas</strong> – um lugar para compartilhar o que tenho aprendido sobre código, arquitetura e carreira, sem a pretensão de dar a última palavra. Cada artigo é um convite para explorar juntos.
          </p>
          <p>
            <strong className="text-text-primary font-semibold">O nome Código Vermelho não é acaso.</strong> Vermelho é a cor que atravessa a história dos que trabalham — o sangue derramado em lutas por direitos, dignidade e um futuro menos desigual. Aqui, código é ferramenta de emancipação, e a técnica anda junto com a consciência de que tecnologia não é neutra. Meu compromisso é produzir conhecimento para quem constrói o mundo real.
          </p>
        </div>
        <div className="mt-8 pt-6 border-t border-border-light">
          <RotatingContent
            items={QUOTE_ITEMS}
            className="font-serif italic text-xl text-accent leading-relaxed"
            interval={7000}
          />
        </div>
      </div>
    </div>
  );
}
