# DESIGN.md — Rocha Digital Studio

```design-tokens
fonts: Plus Jakarta Sans, Inter, JetBrains Mono
colors: #302C20, #28241A, #363225, #21324A, #2A4060, #F2EDE5, #B8B2A6, #57B0FF, #FF9C71, #34D399
radii: 0px, 6px, 10px, 14px, 9999px
```

---

## 1. Verdade do Produto
- **Quem usa, em que situação e aparelho:** Empreendedores locais (muitas vezes no celular) buscando site, landing page ou automação, e avaliadores técnicos (desktop) inspecionando projetos e código no GitHub.
- **O que o produto faz em uma frase:** Apresenta os serviços digitais sob medida de Otávio Rocha, exibe projetos reais ligados aos seus repositórios no GitHub e permite montar um briefing local em 3 passos.
- **Restrições:** Todos os hiperlinks externos apontam para `github.com/OtavioRochaDeveloper`; zero métricas ou clientes inventados; acessibilidade WCAG 2.1 AA; português do Brasil.
- **Sucesso observável:** Em até 3 segundos no Hero o visitante entende exatamente o que o estúdio constrói; nos projetos entende antes de clicar que o link abre o repositório no GitHub; no Montador conclui os 3 passos e copia/baixa o resumo sem atrito.
- **Material real disponível:** Repositórios oficiais no GitHub (`Sistema-de-Controle-Financeiro`, `E-Stock` e demais repositórios públicos de `OtavioRochaDeveloper`), símbolo geométrico do arco/porta e estrela coral de 8 pontas. Slot preparado para foto real de Otávio Rocha em `public/otavio-rocha.jpg` (com fallback limpo `OR`).

## 2. Leitura e Intenção das Páginas
Lendo isto como: landing page institucional e portfólio de engenharia para negócios locais e avaliadores técnicos, linguagem editorial-arquitetônica escura e quente, em React + Vite + Tailwind CSS.

| Superfície | Intenção | Variação | Movimento | Densidade |
| :--- | :--- | :---: | :---: | :---: |
| Landing Page (`rochadigital`) | Convencer & Mostrar | Média-Alta | Baixa-Média | Baixa-Média |
| Montador de Projeto (Seção 04) | Operar | Baixa | Baixa | Média |
| Kit Visual Instagram | Mostrar & Convencer | Média | Baixa | Baixa |

**Dials de Liveliness (`antislop`):**
- `ENERGY`: **2 (Equilibrado)** — presença firme de estúdio autoral, sem ruído neon nem apatia corporativa.
- `RHYTHM`: **2 (Variação moderada)** — alterna grid assimétrico 7/5 no Hero, faixa horizontal densa, grade contínua de 4 colunas (`1px`), grid 2×2 de portfólio e virada cromática única na seção de conversão.
- `MOTION`: **2 (Transições leves)** — `180–240ms ease-out` em abas, filtros, acordeões e brilho de borda no hover dos CTAs; tudo protegido por `prefers-reduced-motion`.

## 3. Direção Visual e Proibições do Projeto
- **Direção:** Estética de estúdio de software autoral com calor humano: fundo **oliva-carvão quente (`#302C20`)** em vez de preto frio ou roxo genérico, tipografia display firme em off-white (`#F2EDE5`), divisórias arquitetônicas finas de `1px` e dois símbolos proprietários constantes: o **arco/portal** ("uma porta aberta") e a **estrela coral de 8 pontas (`✴`)**.
- **Proibições além do catálogo:**
  - Nunca usar travessão (`—`) solto em contadores ou rótulos de UI (usar `01 / 03`, nunca `01 — 03`).
  - Nunca usar seta diagonal `↗` em bullets estáticos não-clicáveis (reservar `↗` apenas para links externos ao GitHub).
  - Nunca usar botão marinho `#21324A` sem borda luminosa `#57B0FF` sobre o fundo `#302C20` (falha WCAG 1.4.11).
  - Nunca usar headline bicolor (última palavra em outra cor com sublinhado rabiscado) no `h1`.
- **Exceções permitidas ao catálogo:**
  - Virada de tema única (`E10`) na seção `04 — Montador de Projeto` para `#21324A`, justificada como destaque focal da área de conversão.
  - Numeração `01–04` apenas no processo sequencial (`Entender → Entregar`) e no stepper do Montador (`01 / 03`).

## 4. Cor e Função de Cada Token

| Token CSS | HEX | Papel Funcional | Contraste contra `#302C20` |
| :--- | :---: | :--- | :---: |
| `--bg-canvas` | `#302C20` | Fundo principal quente da página | Base |
| `--bg-surface` | `#28241A` | Superfície elevada sutil / cards internos / rodapé | `1.14:1` (usar com `--border-subtle`) |
| `--bg-surface-alt` | `#363225` | Hover suave de linha / card secundário | `1.12:1` |
| `--bg-navy` | `#21324A` | Fundo exclusivo da seção de conversão (`04`) e base do botão CTA primário | `1.07:1` (CTA exige borda `--accent-blue`) |
| `--bg-navy-hover` | `#2A4060` | Estado hover do botão CTA primário com glow suave | Elevação luminosa |
| `--text-primary` | `#F2EDE5` | Títulos (`h1`–`h3`), texto principal e rótulo de botões | **`11.96:1` (WCAG AAA)** |
| `--text-secondary` | `#B8B2A6` | Parágrafos de apoio, descrições de card e metadados | **`6.92:1` (WCAG AA+)** |
| `--accent-blue` | `#57B0FF` | Borda luminosa dos CTAs primários, links de ação, estados ativos e ícones | **`6.01:1` (WCAG AA)** |
| `--accent-coral` | `#FF9C71` | Estrela de 8 pontas (`✴`), acento editorial quente e detalhes de marca | **`6.80:1` (WCAG AA)** |
| `--accent-success` | `#34D399` | Feedback de sucesso ("Resumo copiado", status positivo) | **`8.10:1` (WCAG AAA)** |
| `--border-subtle` | `rgba(242, 237, 229, 0.14)` | Linhas divisórias arquitetônicas `1px` | Estrutural |
| `--border-cta` | `rgba(87, 176, 255, 0.85)` | Borda luminosa de alto contraste nos CTAs `#21324A` | **`>= 4.5:1` (WCAG 1.4.11 PASS)** |

## 5. Tipografia
- **Display (`--font-display`):** `Plus Jakarta Sans` (pesos `600`, `700`, `800`), `letter-spacing: -0.025em`, `line-height: 1.06`, `text-wrap: balance`.
- **Texto / UI (`--font-sans`):** `Inter` (pesos `400`, `500`, `600`), corpo `16px`, `line-height: 1.6`, medida máxima `65ch`, `text-wrap: pretty`.
- **Mono (`--font-mono`):** `JetBrains Mono` (pesos `400`, `500`), uso exclusivo para rótulos curtos, números de passo (`01 / 03`), tags de stack e endpoints de API (`tabular-nums`).

## 6. Espaço e Grade
- **Escala base 4px:** `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`.
- **Container:** `max-width: 1200px` centralizado (`px-5 sm:px-8`), garantindo que linhas divisórias de Header e Footer alinhem 100% à grade sem cortes assimétricos.
- **Padding por função de seção:** Hero `pt-12 pb-20`; Manifesto `py-6`; Serviços/Portfólio/Processo/FAQ `py-20 lg:py-28`; Montador `py-20 lg:py-24`.

## 7. Componentes
- **Botão CTA Primário:** fundo `#21324A`, texto `#F2EDE5`, borda `1.5px solid #57B0FF` + `box-shadow: 0 0 0 1px rgba(87,176,255,0.22), 0 8px 24px rgba(87,176,255,0.12)`; no `:hover`, fundo `#2A4060`, borda `#7CC4FF` e brilho suave `0 0 24px rgba(87,176,255,0.28)`. Altura mínima `48px` (conforto de toque mobile).
- **Botão Secundário / Link de Ação:** texto `#F2EDE5` ou `#57B0FF` sem caixa pesada; `↗` exclusivo para links externos ao GitHub, `↓` / `→` para navegação interna.
- **Raios (`border-radius`):** `6px` (tags/inputs), `10px` (botões/filtros), `14px` (cards e containers), `9999px` (apenas stepper circular e avatar/badges pontuais).
- **Ícones:** todos padronizados em `viewBox="0 0 24 24"`, `width="20"` ou `24"`, `stroke-width="1.75"`.

## 8. Movimento
- Durações: `180ms–240ms cubic-bezier(0.2, 0.8, 0.2, 1)`.
- Propriedades animadas: apenas `opacity`, `transform`, `border-color`, `background-color` e `box-shadow` (nunca `transition: all`).
- `@media (prefers-reduced-motion: reduce)` zera transições e deslocamentos.

## 9. Imagem, Conteúdo e Voz
- **Voz:** Estúdio digital autoral liderado por Otávio Rocha — direto, calmo, transparente, sem jargão vazio (*"próximo nível"*, *"solução completa"*).
- **Fotografia / Mídia:** Moldura em arco preparada para foto real de Otávio Rocha (`public/otavio-rocha.jpg`) com fallback tipográfico limpo `OR`; cards de portfólio retos (sem inclinação repetida) com rótulo explícito `"Ver repositório no GitHub ↗"` e transparência sobre releituras visuais.

## 10. Faça / Não Faça
- **Faça:** Diga no `h1` em 3 segundos o que o estúdio constrói; sinalize explicitamente `"GitHub"` nos links de repositório; mantenha toda a linha do FAQ clicável (`>= 48px`).
- **Não faça:** Não invente depoimentos/números; não use `↗` em bullets estáticos; não use travessão `—` em UI; não publique atrás de login HTTP 401.

## 11. Registro de Decisões

### 2026-12-17 — Contraste do CTA Primário (Marinho + Borda Luminosa)
- **Contexto:** Auditoria WCAG 2.1 detectou contraste `1.07:1` entre `#21324A` e `#302C20`.
- **Decisão:** Manter o preenchimento marinho `#21324A` aprovado pelo fundador, adicionando borda luminosa `#57B0FF` (`1.5px`) e brilho suave no hover (`#2A4060` + glow contido).
- **Porquê:** Preserva a sobriedade da paleta original enquanto garante destaque imediato no Teste do Borrão e conformidade WCAG 1.4.11 (`>= 3.0:1`).
- **Não faça:** Não remover a borda `#57B0FF` nem voltar para botão marinho sem contorno sobre `#302C20`.
- **Páginas:** marketing, app e templates de Instagram.

### 2026-12-17 — Hiperlinks Externos Exclusivos para o GitHub
- **Contexto:** Todos os links externos de portfólio e exploração técnica devem apontar para os repositórios oficiais de `OtavioRochaDeveloper` no GitHub.
- **Decisão:** Centralizar URLs em `src/data/links.ts` e rotular explicitamente `"Ver repositório no GitHub ↗"` com ícone do GitHub em cada card.
- **Porquê:** Alinha expectativa do visitante (Heurísticas 1 e 2 de Nielsen) e valoriza a vitrine de engenharia real.
- **Não faça:** Não usar botões circulares mudos `↗` sem indicar o destino GitHub.
- **Páginas:** marketing.
