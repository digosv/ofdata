# ofdata

Blog de aulas sobre dados — texto curto, exemplo que roda, sem enrolação.

> Nome de trabalho: **ofdata**. A pasta e o domínio podem mudar depois.

## Requisitos

- Node.js 18+ (testado com Node 26)
- npm

## Como rodar

```bash
npm install
npm run dev
```

Abre em `http://localhost:4321`.

## Como escrever uma aula

1. Crie um arquivo `.mdx` em `src/content/blog/`.
2. Preencha o frontmatter:

```yaml
---
title: "Título da aula"
description: "Resumo curto que aparece no card e no Google."
pubDate: 2026-12-04
tags: ["sql", "fundamentos"]
draft: false   # true = não publica
---
```

3. Escreva o conteúdo em Markdown. Blocos de código com ```sql, ```python, etc.

O schema em `src/content.config.ts` valida o frontmatter: se faltar campo, o
build quebra de propósito.

## Estrutura

```
src/
├── components/        PostCard, etc.
├── content/
│   └── blog/          ← suas aulas (.mdx)
├── content.config.ts  ← schema do frontmatter
├── layouts/           BaseLayout
├── pages/
│   ├── index.astro    home
│   ├── blog/          lista + rota de cada aula
│   └── sobre.astro
└── styles/global.css
```

## Build e preview

```bash
npm run build     # gera dist/
npm run preview   # serve o build localmente
```

## Deploy

1. Suba o projeto pro GitHub.
2. Conecte o repo na [Vercel](https://vercel.com) ou [Netlify](https://netlify.com).
3. Build command: `npm run build` · Output: `dist`.

Cada `git push` publica sozinho.

## Pendências antes de publicar

- [x] Definir o nome → **ofdata** (*of data* = "de dados")
- [ ] Registrar o domínio e trocar `site` em `astro.config.mjs`
- [ ] Escrever as 3 primeiras aulas
- [ ] Adicionar link do LinkedIn / GitHub na página Sobre
