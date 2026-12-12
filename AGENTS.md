---
description: Regras do workspace Trilha do Investidor BR — fluxo de validação, commit e push automático para o GitHub (GitHub Pages) e invariantes de layout/build.
---

# Regras do Projeto — Trilha do Investidor BR

## Fluxo Obrigatório de Git e GitHub

Este repositório está conectado ao GitHub (`origin/main`) e possui deploy automático no GitHub Pages (`.github/workflows/deploy.yml`) disparado a cada push em `main`.

Ao concluir qualquer alteração solicitada pelo usuário:

1. **Valide o build antes de commitar:** execute `npm run build` (`tsc -b && vite build`) e confirme saída sem erros.
2. **Revise o que será versionado:** execute `git status` e adicione apenas os arquivos pertinentes à tarefa (evite `git add -A` cego para não subir arquivos temporários, segredos ou pastas locais não relacionadas).
3. **Crie um commit claro e objetivo:** escreva mensagem descritiva em português resumindo o que foi alterado (ex: `feat: adiciona conteúdo completo da Fase 3 (Renda Fixa)` ou `fix: mantém barra lateral fixa durante o scroll`).
4. **Suba automaticamente para o GitHub:** execute `git push origin main` somente após o build passar.
5. **Não suba trabalho quebrado ou intermediário:** faça commit e push ao final de cada bloco concluído e validado (ou antes de parar para revisão de uma etapa).

## Invariantes de Build e Interface

- **GitHub Pages (`vite.config.ts`):** preserve `base: './'` para que os caminhos de assets funcionem corretamente no GitHub Pages.
- **Sidebar fixa no desktop (`src/components/layout/Sidebar.tsx`):** a barra lateral recolhível deve permanecer sempre visível durante o scroll da página (`sticky top-0 self-start h-screen` aplicado no próprio `<aside>`). Nunca envolva um elemento `sticky` dentro de um ancestral com `overflow-hidden`.
- **Estética Notion:** mantenha modo claro (`#FFFFFF` / `#F7F7F5`, texto `#37352F`) e modo escuro grafite suave (`#191919` / `#202020`), bordas sutis de `1px` e conteúdo pedagógico aprofundado separado em `src/data/fase1.ts`..`fase5.ts`.
