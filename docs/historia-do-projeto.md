# A História de Como Nasceu o Rocha Digital Studio

Este documento registra a origem, as decisões de engenharia e a evolução do **Rocha Digital Studio** — o portfólio de entrada de **Otávio Rocha** no universo da Engenharia de Software.

---

## 1. O Ponto de Partida: Mais do que um Cartão de Visitas
A ideia do **Rocha Digital Studio** começou a partir de uma inquietação prática: em vez de apresentar apenas uma lista estática de links ou um currículo em PDF, como construir uma **porta de entrada autoral** que mostrasse, na prática, a autonomia de um engenheiro de software capaz de pensar produto, interface, arquitetura, banco de dados e automação?

A primeira versão nasceu como um experimento visual rápido (protótipo hospedado em ambiente privado de rascunho) para validar o conceito de um estúdio digital com personalidade própria:
- **Fugir do visual genérico:** em vez de preto puro com roxo neon, a marca assumiu uma paleta **oliva-carvão quente (`#302C20`)**, tipografia firme em off-white (`#F2EDE5`), azul luminoso (`#57B0FF`) e coral (`#FF9C71`).
- **Um símbolo com significado:** o logotipo em formato de **arco/portal** e a frase *"Uma porta aberta para o próximo passo do seu negócio"* se tornaram a assinatura visual que conecta o site, o avatar do fundador e o kit de identidade visual do Instagram.

---

## 2. A Virada Técnica: Auditoria Real Antes do Código Definitivo
Antes de simplesmente publicar o protótipo inicial, o projeto passou por uma **auditoria completa de engenharia, UX, acessibilidade (WCAG 2.1) e posicionamento**:

1. **Contraste medido nos pixels (WCAG 1.4.11):** a medição direta de luminância revelou que os botões principais em azul-marinho (`#21324A`) sobre o fundo `#302C20` tinham contraste de superfície de apenas **`1.07:1`** — o texto interno era legível (`11.13:1`), mas a caixa do botão desaparecia na visão periférica. A decisão foi preservar a sobriedade do marinho adicionando **borda luminosa `#57B0FF` (`1.5px`)** e brilho sutil no hover.
2. **Clareza imediata no Hero:** trocamos frases genéricas (*"Seu negócio. O próximo nível."*) por uma declaração direta de engenharia (*"Sites, sistemas e automações com arquitetura real."*).
3. **Semiótica e Affordance:** removemos setas externas (`↗`) de listas estáticas e passamos a rotular explicitamente cada projeto com **`Ver repositório no GitHub ↗`**, alinhando a expectativa de visitantes técnicos e clientes.
4. **Identidade humana real:** substituímos as iniciais genéricas `OR` pela **foto real do fundador** dentro da moldura em arco da marca.
5. **De protótipo de estudo para projetos reais de autonomia:** a vitrine foi atualizada para refletir os sistemas reais construídos no ecossistema de engenharia de Otávio Rocha:
   - **FCS — Financial Control System** (React 19, TypeScript, Zod, Vitest, CI)
   - **E-Stock** (Node.js, Express, JWT + RBAC por papéis, hardening P0)
   - **Cadência** (Next.js App Router, Supabase/PostgreSQL com RLS em 100% das tabelas)
   - **Eurostore Ofertas Bot** (automação zero-dependências em Node.js para Telegram e WhatsApp)

---

## 3. A Reconstrução para Produção
O protótipo foi então reconstruído do zero em uma arquitetura limpa e escalável (**React 19 + Vite 6 + TypeScript strict + Tailwind CSS v4**), acompanhado por:
- **Contexto vivo (`conductor/`):** visão de produto, stack, workflow e tracks.
- **Fonte de verdade visual (`DESIGN.md`):** tokens, tipografia, regras de movimento e registro de decisões (ADRs visuais).
- **Extensão de marca (`docs/instagram-brand-kit.md`):** guia completo de identidade visual sincronizado para o Instagram.
- **Deploy contínuo na Vercel + código aberto no GitHub:** eliminando barreiras de acesso e transformando o próprio site em uma peça viva de portfólio.

---

## 4. O Que Este Repositório Representa
Mais do que um site pronto, o **Rocha Digital Studio** é um **projeto vivo e incremental**. Cada melhoria de copy, cada novo sistema conectado à vitrine e cada evolução de arquitetura documentada aqui registra a trajetória real de amadurecimento em Engenharia de Software.
