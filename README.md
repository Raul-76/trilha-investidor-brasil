# Trilha do Investidor BR

Roadmap interativo de investimentos para iniciantes no mercado brasileiro, com interface editorial estilo Notion, exemplos numéricos em Reais (R$), simuladores financeiros e glossário com tooltips integrados.

## Funcionalidades

- **Roadmap visual em 5 fases (19 aulas):**
  - **Etapa 1 (conteúdo completo):**
    - **Fase 1 — Base e Matemática Financeira:** organização financeira e reserva de emergência, inflação e poder de compra, juros simples vs. compostos, taxas equivalentes e rentabilidade nominal vs. real, e tripé dos investimentos.
    - **Fase 2 — Como Funciona o Mercado Brasileiro:** Banco Central, CVM, B3 e corretoras vs. bancos; principais indexadores (Selic, CDI, IPCA e IGP-M); perfil de investidor e objetivos.
  - **Etapa 2 (ementas mapeadas):**
    - **Fase 3 — Renda Fixa na Prática:** Tesouro Direto, títulos bancários (CDB, RDB, LCI e LCA), crédito privado (Debêntures, CRI e CRA), FGC e marcação a mercado.
    - **Fase 4 — Renda Variável e Diversificação:** ações, FIIs, ETFs/BDRs/fundos e alocação de ativos.
    - **Fase 5 — Impostos, Custos e Execução:** IR regressivo, IOF, isenções e come-cotas, taxas escondidas, primeiro aporte e rebalanceamento.
- **3 Simuladores Financeiros interativos:**
  - **Calculadora de Juros Compostos** com gráfico evolutivo, opção de desconto da inflação (IPCA) e tabela período a período.
  - **Conversor de Taxas Equivalentes & Ganho Real** (anual ↔ mensal e Equação de Fisher).
  - **Comparador CDB vs. LCI / LCA** considerando tabela regressiva de IR, IOF e taxa equivalente.
- **Glossário do Mercado BR:** 26 termos essenciais pesquisáveis, também acessíveis em tooltips inline ao longo das aulas.
- **Produtividade e UX:** busca rápida (`Ctrl+K` / `Cmd+K`), acompanhamento de progresso e notas de quiz salvos no `localStorage`, filtros por status e tema claro/escuro.

## Tecnologias

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- [Lucide React](https://lucide.dev/)

## Como rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Gerar build de produção
npm run build

# 4. Pré-visualizar o build de produção
npm run preview
```

## Deploy no GitHub Pages

O projeto já está configurado para publicação automática no **GitHub Pages**:

- `vite.config.ts` usa `base: './'` para funcionar corretamente em qualquer URL de repositório (`https://<usuario>.github.io/<repositorio>/`).
- `public/.nojekyll` desativa o processamento Jekyll no Pages.
- `.github/workflows/deploy.yml` faz o build e o deploy automaticamente via **GitHub Actions** a cada push na branch `main`.

Para ativar após subir o repositório, basta ir em **Settings → Pages → Build and deployment → Source** e selecionar **GitHub Actions**.

## Estrutura do projeto

```text
src/
├── components/
│   ├── glossary/    # Glossário pesquisável por categoria
│   ├── layout/      # Sidebar recolhível e Topbar com breadcrumbs
│   ├── lesson/      # Página de aula estilo Notion e mini-quiz
│   ├── roadmap/     # Roadmap visual em 5 fases
│   ├── search/      # Modal de busca rápida (Ctrl+K)
│   ├── simulators/  # Simuladores de juros, taxas e CDB vs. LCI/LCA
│   └── ui/          # Callouts, toggles, tooltips e ícones
├── data/            # Conteúdo das Fases 1–5 e glossário
├── hooks/           # Progresso, tema e persistência em localStorage
├── types/           # Tipos TypeScript do currículo
└── utils/           # Cálculos financeiros, formatadores e tokens visuais
```
