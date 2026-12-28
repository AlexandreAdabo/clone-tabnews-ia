# AGENTS.md

## Projeto

Implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), desenvolvida com agentes de IA.

## Stack

- Next.js (App Router, Turbopack)
- React
- JavaScript puro (sem TypeScript)
- CSS global, sem frameworks de estilo

## Comandos

- `npm install` — instala as dependências
- `npm run dev` — servidor de desenvolvimento em http://localhost:3000
- `npm run build` — build de produção
- `npm start` — serve o build de produção
- `npm run services:up` — sobe o PostgreSQL local no Docker (credenciais em `.env.development`)
- `npm run services:stop` — para o PostgreSQL local
- `npm run services:down` — remove o contêiner do PostgreSQL local
- `npm test` — sobe o banco, gera o build e roda os testes E2E com o Vitest
- `npm run lint` — verifica o código com o ESLint
- `npm run format` — formata os arquivos com o Prettier
- `npm run format:check` — verifica se os arquivos estão formatados

## Convenções

- Manter o código mínimo e seguir as convenções modernas do Next.js (App Router).
- Versões das dependências fixadas de forma exata no `package.json`.
- Textos da interface e mensagens de commit em português.
- Toda rota precisa de um teste E2E em `tests/`, que faz requisições ao servidor de verdade, ligado ao banco de verdade (sem mocks).
- Seguir o GitHub Flow: toda mudança nasce em uma branch criada a partir da `main` atualizada (`git switch main && git pull`), vai para a `main` por meio de um pull request e, depois do merge, a branch é apagada tanto localmente quanto no remoto.
