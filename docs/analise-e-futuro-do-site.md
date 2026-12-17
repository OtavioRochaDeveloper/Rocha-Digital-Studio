# Análise Estratégica & Visão de Futuro — Rocha Digital Studio

**Objetivo deste documento:** mapear com clareza onde o site está hoje (`v1.0`) e como ele deve evoluir passo a passo para se tornar um **ativo sólido de carreira e negócios** como portfólio de entrada de Otávio Rocha na Engenharia de Software.

---

## 1. Diagnóstico Honesto do Estágio Atual (`v1.0`)

### O que já diferencia este portfólio da maioria dos portfólios de entrada
1. **Identidade visual autoral e documentada:** `DESIGN.md` formalizado com tokens reais, contraste WCAG verificado e coerência entre site e Instagram (`docs/instagram-brand-kit.md`).
2. **Prova de autonomia transversal (Full-Stack + Automação):** os 4 projetos exibidos cobrem front-end moderno (`FCS`), segurança back-end e RBAC (`E-Stock`), banco relacional com RLS (`Cadência`) e automação operacional pura (`Eurostore Ofertas Bot`).
3. **Interatividade útil (não decorativa):** o Hero com abas por pilar técnico, o filtro de portfólio e o Montador de Projeto funcional em 3 passos (com cópia e download `.txt` 100% client-side) demonstram cuidado real de UX e engenharia de estado.
4. **Higiene técnica:** TypeScript em modo `strict`, zero vulnerabilidades no `npm audit`, acessibilidade de teclado (`:focus-visible`, skip-link, `aria-expanded`, `prefers-reduced-motion`) e build estático ultrarrápido (`< 1s` no Vite).

### Principais lacunas atuais (oportunidades claras de evolução)
1. **Demos ao vivo dos projetos irmãos:** hoje todos os projetos apontam para os repositórios no GitHub. Assim que `FCS`, `E-Stock` e `Cadência` estiverem publicados (Vercel/Render/Supabase), oferecer **dois botões por projeto** (*"Abrir Demo ao Vivo"* + *"Código no GitHub"*) multiplicará o impacto tanto para recrutadores quanto para clientes não-técnicos.
2. **Páginas de Estudo de Caso (Case Studies Técnicos):** hoje cada projeto ocupa 1 card resumido. Criar rotas detalhadas (`/projetos/fcs`, `/projetos/e-stock`, `/projetos/cadencia`) explicando **Problema → Decisões de Arquitetura → Desafios → Aprendizados** eleva drasticamente a percepção de senioridade.
3. **Captura real no Montador de Projeto (quando abrir agenda comercial):** hoje o Montador para em copiar/baixar o `.txt` local (ótimo para privacidade e portfólio). Para conversão comercial real, vale adicionar uma opção explícita no Passo 3: *"Enviar este resumo pelo WhatsApp"* ou *"Enviar por e-mail / formulário com API"* (mantendo a escolha 100% sob controle do usuário).
4. **Screenshots reais em alta nitidez:** substituir gradualmente os previews estilizados em CSS por capturas reais (ou vídeos curtos `.mp4`/`.webm` leves) das interfaces dos sistemas em funcionamento.
5. **Observabilidade, SEO e Domínio Próprio:** conectar um domínio próprio (ex.: `rochadigital.dev` ou `otaviorocha.dev`), gerar imagem `og-image.png` dedicada para compartilhamento no LinkedIn/WhatsApp e ativar Vercel Analytics / Speed Insights.

---

## 2. Roadmap Evolutivo Recomendado (v1.1 → v2.0)

| Fase | Foco Principal | Entregas Concretas | Impacto na Carreira / Negócio |
| :--- | :--- | :--- | :--- |
| **v1.0 (Atual)** | Fundação limpa e publicação | Site React+Vite+TS na Vercel, foto real, 4 projetos reais no GitHub, `DESIGN.md`, história do projeto e Brand Kit Instagram. | Presença profissional pública, auditável e sem atrito. |
| **v1.1 (Curto Prazo)** | Conexão dos Projetos Vivos | Atualizar `src/data/links.ts` com URLs individuais de cada repo (`Cadência`, `Eurostore-Bot`) e links de **Demo ao Vivo** conforme cada projeto for lançado + prints reais das telas. | Visitantes testam os sistemas funcionando em 1 clique. |
| **v1.2 (Médio Prazo)** | Profundidade de Engenharia | Criar páginas de **Estudo de Caso** (ou modal técnico) por projeto com diagramas de arquitetura, decisões de segurança (RBAC/RLS), métricas de testes e desafios superados. | Diferencial decisivo em entrevistas técnicas e propostas B2B. |
| **v1.3 (Crescimento)** | Distribuição & Autoridade | Domínio próprio, `og-image.png` customizada, Vercel Web Analytics, integração opcional de envio no Passo 3 do Montador e link cruzado com o Instagram (`@rochadigital`). | Profissionalização de marca e geração orgânica de oportunidades. |
| **v2.0 (Escala)** | Plataforma Viva | Seção de **Notas de Engenharia** (artigos curtos sobre decisões reais de código em Markdown/MDX), modo bilíngue (`PT-BR` / `EN`) para vagas internacionais e testes E2E automatizados (Playwright) no CI. | Portfólio competitivo em nível internacional. |

---

## 3. Métricas Simples para Acompanhar a Evolução
- **Qualidade Técnica:** Lighthouse `>= 95` em Performance, Acessibilidade, Boas Práticas e SEO; `0` erros TypeScript; `0` CVEs.
- **Engajamento Real:** Cliques nos links dos repositórios GitHub e conclusão do Montador de Projeto (Passo 1 → Passo 3).
- **Cadência de Evolução:** 1 melhoria documentada por semana (novo print real, novo link de projeto publicado, ou 1 caso técnico detalhado), sempre registrada via commits claros no GitHub para demonstrar consistência de engenharia.
