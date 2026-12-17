<div align="center">

# Rocha Digital Studio

**Portfólio de Engenharia de Software & Estúdio Digital de Otávio Rocha**  
*Sites, sistemas web, APIs e automações construídos com arquitetura real.*

**Acesse em produção:** https://rocha-digital-studio-tvnnx.vercel.app

![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=0B0F19)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## Sobre o Projeto

O **Rocha Digital Studio** é a porta de entrada do meu trabalho como desenvolvedor e futuro Engenheiro de Software. Mais do que uma landing page institucional, o projeto reúne:

- **Identidade visual autoral documentada** em [`DESIGN.md`](./DESIGN.md) (paleta oliva-carvão `#302C20`, acentos `#57B0FF` e `#FF9C71`, contraste WCAG 2.1 verificado).
- **Vitrine de projetos reais de engenharia** ligados diretamente aos meus repositórios no GitHub:
  - **[FCS — Financial Control System](https://github.com/OtavioRochaDeveloper/Sistema-de-Controle-Financeiro):** React 19, TypeScript, Zod, Repository Pattern, Dual Theme, Vitest e CI.
  - **[E-Stock — Estoque & RBAC](https://github.com/OtavioRochaDeveloper/E-Stock):** Node.js, Express, Knex/SQLite, React, JWT e controle de acesso por papéis (`Admin`, `Sale`, `Customer`).
  - **Cadência — Gestão de Consultoria Híbrida:** Next.js App Router, Tailwind CSS v4 e Supabase/PostgreSQL com RLS em 100% das tabelas.
  - **Eurostore Ofertas Bot:** Automação zero-dependências em Node.js com fila segura para Telegram e pacote para Status do WhatsApp.
- **Montador de Projeto Interativo (3 passos):** funciona 100% no navegador do visitante, gera resumo formatado e permite copiar ou baixar em `.txt` sem envio automático de dados.

---

## História & Documentação Completa

- **Como o site surgiu (da ideia e auditoria WCAG até a produção):** [`docs/historia-do-projeto.md`](./docs/historia-do-projeto.md)
- **Análise estratégica e roadmap de futuro (v1.0 → v2.0):** [`docs/analise-e-futuro-do-site.md`](./docs/analise-e-futuro-do-site.md)
- **Sistema de Design (tokens, tipografia e ADRs visuais):** [`DESIGN.md`](./DESIGN.md)
- **Guia de Identidade Visual para Instagram:** [`docs/instagram-brand-kit.md`](./docs/instagram-brand-kit.md)
- **Contexto de produto e arquitetura (`conductor/`):** [`product.md`](./conductor/product.md) · [`tech-stack.md`](./conductor/tech-stack.md) · [`workflow.md`](./conductor/workflow.md) · [`tracks.md`](./conductor/tracks.md)

---

## Estrutura do Repositório

```text
Rocha-Digital-Studio/
├── conductor/                 # Contexto vivo do produto, stack, workflow e tracks
├── docs/
│   ├── historia-do-projeto.md # Origem e decisões de engenharia do site
│   ├── analise-e-futuro-do-site.md # Análise técnica e roadmap v1.0 → v2.0
│   └── instagram-brand-kit.md # Identidade visual sincronizada para Instagram
├── public/
│   └── otavio-rocha.jpg       # Foto do fundador (moldura em arco)
├── src/
│   ├── components/            # Navbar, Hero, Manifesto, Services, Portfolio, Process/Author, ProjectBuilder, FAQ/Footer
│   ├── data/
│   │   ├── links.ts           # Central de URLs dos repositórios GitHub e futuras demos
│   │   └── siteContent.ts     # Copy, projetos reais, serviços, etapas e FAQ
│   ├── App.tsx
│   └── index.css              # Tokens CSS + Tailwind v4 + acessibilidade WCAG
├── DESIGN.md                  # Fonte de verdade visual
└── vercel.json                # Configuração de deploy contínuo na Vercel
```

---

## Como Rodar Localmente

```bash
npm install
npm run dev
```

## Validação e Build de Produção

```bash
npm run typecheck
npm run build
```

---

## Autor

**Otávio Rocha** — Desenvolvedor Full Stack · Engenharia de Software  
GitHub: [@OtavioRochaDeveloper](https://github.com/OtavioRochaDeveloper)
