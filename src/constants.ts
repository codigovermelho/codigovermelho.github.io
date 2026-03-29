import {
  Box,
  Zap,
  Briefcase,
  Scale,
  Globe,
  Music,
  Film,
  MessageSquare,
  BookOpen,
  HeartPulse
} from "lucide-react";
import { CardData } from "./types";
import React from "react";

export const TECNOLOGIA_CARDS: CardData[] = [
  {
    icon: React.createElement(Box, { size: 24 }),
    title: "Programação prática",
    description: "Tutoriais, projetos reais e código reproduzível. Um caderno de experimentos, com erros e acertos documentados."
  },
  {
    icon: React.createElement(Zap, { size: 24 }),
    title: "Frameworks & ferramentas",
    description: "Análises aprofundadas — o que aprendi usando React, Node, Java, Spring, Docker, Kubernetes. Sem dogmas, com contexto."
  },
  {
    icon: React.createElement(Briefcase, { size: 24 }),
    title: "Mercado & carreira",
    description: "Carreira, trabalho, negociação, sindicatos, cooperativas — reflexões em aberto sobre como nos organizar."
  },
  {
    icon: React.createElement(Scale, { size: 24 }),
    title: "Tecnologia com consciência",
    description: "Automação e precarização, software livre, ética em IA, cooperativas — investigando o que está em jogo."
  }
];

export const CULTURA_CARDS: CardData[] = [
  {
    icon: React.createElement(Globe, { size: 24 }),
    title: "Política & sociedade",
    description: "Análises sobre democracia, desigualdade, direitos digitais e o papel da tecnologia na luta de classes."
  },
  {
    icon: React.createElement(Music, { size: 24 }),
    title: "Música & cultura",
    description: "Discos, artistas, indústria musical e como a tecnologia transforma a criação e o consumo de arte."
  },
  {
    icon: React.createElement(Film, { size: 24 }),
    title: "Mídia & narrativas",
    description: "Análises de filmes, séries e animações — técnica, roteiro e impacto cultural."
  },
  {
    icon: React.createElement(MessageSquare, { size: 24 }),
    title: "Comunicação & linguagem",
    description: "Escrita clara, retórica, argumentação e a importância da comunicação na tecnologia e na vida."
  },
  {
    icon: React.createElement(BookOpen, { size: 24 }),
    title: "Filosofia & ética",
    description: "Conceitos fundamentais, ética na tecnologia, existencialismo e a interseção entre filosofia e código."
  },
  {
    icon: React.createElement(HeartPulse, { size: 24 }),
    title: "Saúde & bem-estar",
    description: "Saúde mental, alimentação de qualidade, exercício e produtividade sustentável e o equilíbrio na vida de quem desenvolve software."
  }
];

export const RECENTES_CARDS: CardData[] = [
  {
    tag: "Arquitetura",
    title: "Monolitos bem estruturados: uma escolha que ainda faz sentido (para mim)",
    description: "Complexidade prematura, deploy, produtividade e quando realmente faz sentido dividir serviços.",
    linkText: "Ler artigo",
    secondaryLinkText: "Discutir no GitHub"
  },
  {
    tag: "Back-end",
    title: "Autenticação em APIs: o que aprendi sobre JWT, OAuth e segurança",
    description: "Implementação, segurança, armazenamento de tokens e exemplos em Node.js e Spring Boot.",
    linkText: "Ler artigo",
    secondaryLinkText: "Discutir no GitHub"
  },
  {
    tag: "Ética",
    title: "A falsa neutralidade da tecnologia: investigando como o código pode manipular",
    description: "Algoritmos, vigilância e como decisões técnicas podem reforçar desigualdades.",
    linkText: "Ler artigo",
    secondaryLinkText: "Discutir no GitHub"
  },
  {
    tag: "Filosofia",
    title: "Stoicismo e produtividade: um alerta necessário",
    description: "Reflexões sobre como a filosofia pode ser distorcida para justificar sobrecarga de trabalho.",
    linkText: "Ler artigo",
    secondaryLinkText: "Discutir no GitHub"
  },
  {
    tag: "Software livre",
    title: "Software livre e autonomia: uma reflexão sobre escolhas que nos fortalecem",
    description: "Liberdade, privacidade e o impacto político das tecnologias que usamos no dia a dia.",
    linkText: "Ler artigo",
    secondaryLinkText: "Discutir no GitHub"
  },
  {
    tag: "DevOps",
    title: "Infraestrutura como código: automatizando tarefas",
    description: "Terraform, Ansible e os limites da automação: quando a infraestrutura vira caixa-preta.",
    linkText: "Ler artigo",
    secondaryLinkText: "Discutir no GitHub"
  },
  {
    tag: "Front-end",
    title: "Acessibilidade não é opcional: um guia prático",
    description: "Ferramentas, boas práticas e um manifesto sobre por que a web que construímos precisa incluir todas as pessoas.",
    linkText: "Ler artigo",
    secondaryLinkText: "Discutir no GitHub"
  },
  {
    tag: "Dados",
    title: "Algoritmos e vigilância: como nossos dados são usados contra nós",
    description: "Análise de casos reais de discriminação algorítmica e propostas de regulação democrática para IA.",
    linkText: "Ler artigo",
    secondaryLinkText: "Discutir no GitHub"
  },
  {
    tag: "Cultura",
    title: "A estética do código: escrevemos para humanos",
    description: "Clean Code, convenções e a dimensão política de uma base de código legível e mantida coletivamente.",
    linkText: "Ler artigo",
    secondaryLinkText: "Discutir no GitHub"
  },
  {
    tag: "Economia",
    title: "Cooperativas de tecnologia: um caminho possível",
    description: "Modelos de autogestão, casos de sucesso e como migrar do trabalho precário para a propriedade coletiva dos meios de produção.",
    linkText: "Ler artigo",
    secondaryLinkText: "Discutir no GitHub"
  }
];
