# Workflow — Rocha Digital Studio

## Fluxo de Desenvolvimento
1. **Fonte de verdade visual:** toda alteração de cor, tipografia, raio, borda ou espaçamento deve ser registrada primeiro em `DESIGN.md`.
2. **Fonte de verdade de links:** toda URL externa deve residir em `src/data/links.ts` e apontar para repositórios oficiais de `OtavioRochaDeveloper` no GitHub.
3. **Verificação obrigatória antes de entrega:**
   - Type-check: `npx tsc --noEmit`
   - Build de produção: `npm run build`
   - Checklist `antislop` Delivery Gate (PASS/FAIL) + acessibilidade WCAG AA (desktop e mobile `375px`).
4. **Identidade Visual Instagram:** mantida em sincronia com `DESIGN.md` em `docs/instagram-brand-kit.md`.
