# Tech Stack — Rocha Digital Studio

## Core Stack
- **Runtime / Bundler:** Vite 6 + React 19 + TypeScript 5 (strict mode)
- **Estilização:** Tailwind CSS v4 + CSS Custom Properties sincronizadas com `DESIGN.md`
- **Ícones:** SVG inline autoral padronizado (`24×24`, `stroke-width: 1.75`) para os símbolos da marca (arco/portal, estrela de 8 pontas, Octocat GitHub e ícones de serviços) — zero dependência pesada ou emojis como ícone.
- **Tipografia:** `Plus Jakarta Sans` (display/headings, pesos 600–800) + `Inter` (corpo/UI, pesos 400–600) + `JetBrains Mono` (rótulos técnicos, badges de API e numeração tabular) via Google Fonts com fallback de sistema.
- **Hospedagem alvo:** Build estático puro (`dist/`) compatível com **GitHub Pages**, **Vercel** ou **Cloudflare Pages** (zero bloqueio de login HTTP 401).

## Padrões Técnicos
- **Links centralizados:** `src/data/links.ts` centraliza 100% das URLs dos repositórios GitHub de `OtavioRochaDeveloper`.
- **Dados estruturados separados da UI:** `src/data/siteContent.ts` separa copy, serviços, projetos, etapas e FAQ dos componentes React.
- **Acessibilidade nativa:** landmarks semânticos (`header`, `nav`, `main`, `section`, `footer`), skip-link, `:focus-visible`, `aria-expanded`, `aria-controls`, `aria-pressed`, `prefers-reduced-motion`.
- **Qualidade:** `tsc --noEmit` + `npm run build` limpos antes de qualquer entrega.
