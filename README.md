# Código Vermelho - HomePage

> Tecnologia com consciência de classe. Um caderno de descobertas sobre código, cultura e luta por dignidade.

[![Licença Apache 2.0](https://img.shields.io/badge/Licen%C3%A7a-Apache%202.0-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4)](https://tailwindcss.com/)

## 📖 Sobre o Projeto

**Código Vermelho** é um espaço digital que une desenvolvimento de software com consciência de classe. O projeto documenta aprendizados sobre programação, arquitetura de software, cultura digital e a luta por dignidade no mundo da tecnologia.

### Funcionalidades

- 🎨 Design responsivo com tema claro/escuro
- 🔄 Conteúdo rotativo dinâmico (Hero, seções e citações)
- 📱 Interface moderna com animações suaves
- 📧 Seção de newsletter
- 🃏 Cards categorizados (Tecnologia, Cultura, Publicações recentes)

## 🛠️ Tecnologias

- **React 19** – Biblioteca UI
- **TypeScript** – Tipagem estática
- **Vite** – Build tool e dev server
- **Tailwind CSS 4** – Estilização utilitária
- **Framer Motion** – Animações
- **Lucide React** – Ícones

## 🚀 Como executar localmente

```bash
# Clone o repositório
git clone https://github.com/codigovermelho/codigovermelho.github.io.git
cd codigovermelho.github.io

# Instale as dependências
npm install

# Execute em modo desenvolvimento
npm run dev
```

Acesse `http://localhost:3000` para visualizar.

## 📦 Build para produção

```bash
npm run build
```

Os arquivos estáticos serão gerados na pasta `dist/`.

## 🌐 Publicar no GitHub Pages

### Configuração inicial (apenas uma vez)

1. Certifique-se de que o repositório existe no GitHub
2. O campo `homepage` no `package.json` já está configurado como `https://codigovermelho.github.io/`
3. O `base` no `vite.config.ts` está configurado como `"/"`

### Publicar

```bash
npm run deploy
```

O comando irá:
- Executar `npm run build`
- Enviar o conteúdo da pasta `dist/` para a branch `gh-pages`
- Seu site estará disponível em `https://codigovermelho.github.io/`
