# Guia de Identidade Visual para Instagram — Rocha Digital Studio

**Versão:** 1.0  
**Sincronizado com:** [`DESIGN.md`](../DESIGN.md)  
**Autor / Estúdio:** Otávio Rocha (`github.com/OtavioRochaDeveloper`)

---

## 1. Essência da Marca no Instagram

O Instagram da **Rocha Digital** não deve parecer uma agência genérica de marketing nem um perfil cheio de promessas exageradas. Ele é a extensão social de um **estúdio digital autoral**: visual arquitetônico escuro e quente, explicações diretas em português claro e transparência total sobre o que é construído (com código real visível no GitHub).

- **Arquétipo visual:** Estúdio de engenharia editorial (calmo, preciso, humano e próximo).
- **Símbolos proprietários (assinatura instantânea no feed):**
  1. **O Arco / Portal** (`rochadigital`): representa *"uma porta aberta para o próximo passo do negócio"*. Usado na foto de perfil, moldura de fotos do fundador e recorte de destaques.
  2. **A Estrela Coral de 8 Pontas (`✴` em `#FF9C71`)**: usada com moderação como separador editorial ou selo de destaque em capas.
  3. **Linhas Arquitetônicas de `1px`** (`rgba(242, 237, 229, 0.16)`): organizam carrosséis em grade limpa sem precisar encher a tela de caixas e sombras.
  4. **Botão / Pílula de CTA Marinho com Borda Luminosa**: preenchimento `#21324A` + borda `2px solid #57B0FF` + texto `#F2EDE5` (mesma assinatura dos CTAs do site).

---

## 2. Tokens de Cor para Canva, Figma e Editores de Vídeo

Use rigorosamente os mesmos códigos HEX do site (`DESIGN.md`). **Regra de proporção por peça:** **70%** neutros escuros, **20%** texto off-white, **10%** acentos (azul claro + coral).

| Uso na Arte | Nome do Token | HEX | Regra de Aplicação |
| :--- | :--- | :---: | :--- |
| **Fundo principal do feed / carrossel** | Oliva-Carvão | `#302C20` | Base padrão de 80% das peças (quente e autoral). |
| **Card interno / capa de destaque** | Oliva Profundo | `#28241A` | Blocos internos com borda `1px` em `#F2EDE5` a 16%. |
| **Peça de destaque / CTA final / oferta** | Marinho Rocha | `#21324A` | Reservar para último slide de carrossel, posts de oferta ou quadros de conversão. |
| **Títulos e texto principal** | Off-White Papel | `#F2EDE5` | Nunca usar branco puro `#FFFFFF` em fundos grandes. |
| **Texto de apoio / legendas na arte** | Areia Suave | `#B8B2A6` | Subtítulos, numeração de slides e notas de rodapé. |
| **Acento técnico / bordas CTA / links** | Azul Luminoso | `#57B0FF` | Borda dos botões `#21324A`, palavras técnicas, ícones lineares e indicadores de slide. |
| **Acento humano / estrela editorial** | Coral Rocha | `#FF9C71` | Estrela `✴` de 8 pontas e pequenos detalhes quentes (máximo 1 ponto focal por slide). |
| **Feedback positivo / status concluído** | Verde Menta | `#34D399` | Apenas para indicadores de status (`200 OK`, entregas concluídas). |

---

## 3. Tipografia para Peças Sociais (Escala Pronta)

Todas as fontes abaixo são gratuitas no **Google Fonts**, **Figma** e **Canva**.

| Papel | Fonte | Peso | Tamanho em Post 4:5 (`1080×1350`) | Tamanho em Story/Reels (`1080×1920`) |
| :--- | :--- | :---: | :---: | :---: |
| **Headline / Capa** | `Plus Jakarta Sans` | ExtraBold (800) ou Bold (700) | `68–84 px` (altura de linha `1.05`, tracking `-2%`) | `72–88 px` |
| **Subtítulo / Intertítulo** | `Plus Jakarta Sans` | SemiBold (600) | `38–46 px` (`1.2`) | `42–50 px` |
| **Corpo de texto** | `Inter` | Regular (400) / Medium (500) | `28–34 px` (`1.45`) — nunca menor que `26 px` | `32–38 px` |
| **Rótulo / Tag / Nº de Slide** | `JetBrains Mono` | Medium (500) | `20–24 px` (caixa alta, tracking `+8%`) | `22–26 px` |

> **Regra de ouro tipográfica:** máximo de **35 palavras por slide** de carrossel. Se passou disso, divida em dois slides.

---

## 4. Arquitetura do Perfil (Pronto para Aplicar)

### 4.1 Foto de Perfil (`320×320 px` circular)
- **Opção A (Marca):** Fundo sólido `#302C20` com o símbolo geométrico do **arco/portal** centralizado em `#F2EDE5`, ocupando 52% do diâmetro (respeitando margem de respiro contra o corte circular do Instagram).
- **Opção B (Fundador — maior conexão local):** Foto real bem iluminada de **Otávio Rocha** com fundo neutro escuro ou tratado em tom quente `#302C20`, enquadrada do peito para cima com expressão natural.

### 4.2 Nome Pesquisável (campo *Nome*)
`Rocha Digital | Sites, Sistemas e Automações` *(ajuda na busca interna do Instagram por serviço).*

### 4.3 Bio (3 variações prontas dentro dos 150 caracteres)

**Opção 1 — Direta e equilibrada (Recomendada):**
```text
Sites, landing pages e automações sob medida para o seu negócio.
Estúdio digital por Otávio Rocha.
Código aberto e projetos reais no GitHub ↓
```

**Opção 2 — Mais técnica (foco em engenharia + negócios):**
```text
Engenharia de software aplicada a negócios locais.
Sites rápidos, sistemas web e integrações sob medida.
Portfólio e repositórios ↓
```

**Opção 3 — Enxuta e editorial:**
```text
Uma porta aberta para o próximo passo do seu negócio.
Sites, sistemas e automações por Otávio Rocha.
Conheça os projetos ↓
```

### 4.4 Capas dos 5 Destaques (`1080×1920 px`, ícone central em `420×420 px`)
Todos os destaques seguem a mesma base `#28241A` com um anel fino interno (`rgba(242,237,229,0.18)`) e ícone linear (`stroke-width: 2.5`) centralizado:

| Destaque | Ícone Linear | Cor do Ícone | Conteúdo Recomendado |
| :--- | :--- | :---: | :--- |
| **Comece aqui** | Arco / Portal da marca | `#F2EDE5` | Apresentação de Otávio Rocha, o que a Rocha Digital faz e como pedir orçamento. |
| **Serviços** | Quadrado duplo / Grid | `#57B0FF` | 4 cards claros: Sites, Landing Pages, Automações e Integrações. |
| **Projetos** | Chaves `{ }` | `#57B0FF` | Demonstração curta em vídeo/print dos projetos reais (`Controle Financeiro`, `E-Stock`, `Rocketnotes`) + link para o GitHub. |
| **Processo** | 4 passos lineares | `#FF9C71` | Como funciona do início à entrega (`Entender → Planejar → Construir → Entregar`). |
| **Bastidores** | Estrela `✴` | `#FF9C71` | Rotina real de código, decisões de design, testes e estudos em Engenharia de Software. |

---

## 5. Specs de Formatos e Safe Zones

### 5.1 Carrossel Educativo ou Estudo de Caso (`1080 × 1350 px` — proporção 4:5)
- **Margens seguras:** `88 px` nas laterais, `96 px` no topo e no rodapé.
- **Cabeçalho fixo (Slides 2 em diante):** esquerda `ROCHA DIGITAL` (`JetBrains Mono 20px`, `#B8B2A6`), direita `02 / 06` (`JetBrains Mono 20px`, `#57B0FF`), separados por linha horizontal `1px`.
- **Estrutura de 6 slides:**
  1. **Capa (`#302C20`):** Tag curta em mono no topo + Headline direta de até 8 palavras (`Plus Jakarta Sans 76px`, `#F2EDE5`) + elemento visual central (print real ou diagrama limpo) + estrela coral `✴` discreta.
  2. **O Problema (`#302C20`):** Dor concreta de um negócio local ou erro técnico comum (sem jargão).
  3. **A Solução na Prática (`#28241A`):** Antes vs. Depois ou print reto da interface/fluxo.
  4. **Como Funciona por Baixo (`#302C20`):** 3 blocos separados por linha `1px` explicando a decisão de engenharia/design.
  5. **Lição ou Checklist (`#302C20`):** Lista escaneável (usando traço `–`, nunca `↗` nem emoji).
  6. **Fechamento / CTA (`#21324A` — virada cromática do site):** Resumo em 1 frase + botão visual `#21324A` com borda `#57B0FF` (`"Veja os projetos no link da bio"`) + handle `@rochadigital` (ou seu `@` oficial).

### 5.2 Capas de Reels (`1080 × 1920 px` com corte de Grid `1080 × 1350 px`)
- **Atenção ao novo grid 3:4 do Instagram:** Mantenha **100% do título e da foto** dentro do retângulo central `1080 × 1350 px` (deixando `285 px` livres no topo e `285 px` livres na base para não cortar no perfil).
- **Estilo da capa:** Frame real do vídeo ou fundo `#302C20` com faixa inferior escura suave, etiqueta mono de 2 palavras em `#57B0FF` e título de no máximo 2 linhas em `#F2EDE5`.

### 5.3 Stories (`1080 × 1920 px`)
- **Zonas proibidas para texto/enquete:** primeiros `250 px` do topo (foto/nome do perfil) e últimos `320 px` do rodapé (barra de resposta/compartilhar).
- **Padrão de bastidores:** Foto real da tela do código ou do caderno de rascunho + 1 bloco curto de texto em `Inter` com fundo `#28241A` a 90% de opacidade e borda fina `1px`.

---

## 6. Ritmo de Grid (3 Colunas) e 4 Pilares Editoriais

Para manter um feed visualmente harmônico sem parecer engessado (evitando xadrez artificial):
- **Regra de ritmo:** alterne **2 posts de base `#302C20`** para **1 post de quebra** (foto real de bastidores/fundador ou card `#21324A` marinho).
- **4 Pilares de Conteúdo:**
  1. **Bastidores de Código & Projetos (35%):** mostrar decisões reais dos repositórios do GitHub (`Sistema-de-Controle-Financeiro`, `E-Stock`, `Rocketnotes`), explicando o problema de negócio que aquele código resolve.
  2. **Clareza Digital para Negócios Locais (30%):** o que faz um site carregar rápido, por que um botão sem contraste perde clientes, o que uma landing page precisa ter na primeira dobra.
  3. **Design & Engenharia Sem Enrolação (20%):** mini-auditorias visuais (antes/depois de tipografia, contraste WCAG, organização de fluxo).
  4. **Processo & Autoridade Humana (15%):** quem é Otávio Rocha, rotina de desenvolvimento, aprendizados práticos de Engenharia de Software.

---

## 7. Checklist Anti-Slop para Toda Peça do Instagram

Antes de publicar qualquer carrossel, Reel ou Story, valide:
- [ ] A paleta usa apenas os tokens de `DESIGN.md` (`#302C20`, `#21324A`, `#F2EDE5`, `#57B0FF`, `#FF9C71`) — zero roxo neon, zero gradiente arco-íris?
- [ ] O título da capa diz o assunto real em até 3 segundos (sem *"eleve seu negócio ao próximo nível"*)?
- [ ] Zero travessão (`—`) solto em etiquetas/títulos e zero excesso de emojis como bullets?
- [ ] Prints de telas ou código estão **retos, nítidos e legíveis no celular** (sem texto de `8px` impossível de ler)?
- [ ] Quando mencionar um projeto de estudo ou código aberto, está explícito que o repositório completo pode ser conferido no GitHub?
- [ ] O texto respeita a safe zone do grid (`1080×1350`) e tem contraste mínimo WCAG AA?
