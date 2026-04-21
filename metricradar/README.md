# MetricRadar

Dashboard de métricas SaaS (frontend) feito com **Vite + React + TypeScript**, **Tailwind**, componentes **shadcn/ui** e gráficos com **Recharts**.

Atualmente, a home do dashboard exibe 3 widgets:
- **MRR** (receita recorrente mensal) + variação vs. mês anterior
- **Churn Rate** (sempre exibido como negativo, 1 casa decimal)
- **NPS** (inteiro)

Os dados são mockados em `src/mocks/metrics.ts` e o “fetch” é simulado via `setTimeout` (com skeletons de carregamento).

## Rodando o projeto

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Testes e cobertura

O projeto usa **Vitest** + **Testing Library** + **jsdom**.

```bash
# roda testes
npx vitest run

# roda testes com coverage
npx vitest run --coverage
```

Setup do ambiente de testes:
- `vite.config.ts`: configuração do Vitest (`environment: 'jsdom'`, `globals: true`, `setupFiles`)
- `src/test/setup.ts`: importa `@testing-library/jest-dom/vitest`

## Estrutura do dashboard

- `src/App.tsx`: página inicial do dashboard (título "MetricRadar" + grid responsivo 1 col / 3 col)
- `src/features/dashboard/widgets/`: widgets e skeletons
  - `mrr-widget.tsx` / `mrr-widget-skeleton.tsx`
  - `ChurnWidget.tsx` / `ChurnWidgetSkeleton.tsx`
  - `NpsWidget.tsx` / `NpsWidgetSkeleton.tsx`

## Cursor AI: rules e skills do projeto

Este repositório documenta regras e skills para guiar o Cursor/Agent durante o desenvolvimento.

### Rule: `.cursorrules`

Arquivo com **regras de implementação** e **padrões de arquitetura** para o projeto:
- **Stack obrigatória**: Vite, Tailwind (com `cn()`), shadcn/ui e Recharts
- **Arquitetura**: organizar por features em `src/features/[feature]` (ex.: `src/features/dashboard/widgets`)
- **Widgets como “dumb components”**: recebem `title`, `value`, `trend` (quando aplicável) e `isLoading`
- **Loading state**: sempre usar `Skeleton` (shadcn/ui), nunca `Loading...`
- **Dados**: sempre vindos de `src/mocks/metrics.ts` (não inventar dado dentro do componente)
- **Estilo/qualidade**: TypeScript strict e cores de tendência (`text-green-600`, `text-red-600`, `text-gray-600`)

### Skill: `metric-formatter` (`.cursor/skills/metric-formatter.md`)

Define as **regras de negócio de formatação** (pt-BR) usadas no dashboard:
- **MRR/ARR**: BRL com `R$` e abreviação para milhões/bilhões (ex.: `R$ 1,2M`)
- **Churn Rate**: sempre `-X,X%` (negativo, 1 casa decimal)
- **NPS**: inteiro (sem casas decimais)

### Skill: `test-automation-expert` (`.cursor/skills/test-automation-expert.md`)

Define o padrão de **testes automatizados** do projeto:
- **Stack**: Vitest + Testing Library + jest-dom + jsdom
- **Timers**: uso de `vi.useFakeTimers()` quando houver `setTimeout`
- **Foco**: comportamento do usuário (o que aparece na UI), não detalhes internos de `useState`
- **Cobertura mínima**: garantir pelo menos **95%** em `Stmts | Branch | Funcs | Lines` para os arquivos testados
