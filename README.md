# TutorTI

Tutor preparatório para concursos de TI no formato Certo/Errado (padrão Cebraspe). Projeto prático
das disciplinas de Interação Humano-Computador e Qualidade de Software.

## Requisitos

- Node.js 24 LTS (versão em `.nvmrc`; com nvm: `nvm use`)

## Comandos

| Comando                | O que faz                                      |
| ---------------------- | ---------------------------------------------- |
| `npm install`          | Instala as dependências                        |
| `npm run dev`          | Servidor de desenvolvimento do Vite            |
| `npm run build`        | Gera a versão de produção em `dist/`           |
| `npm run lint`         | ESLint com as regras de Clean Code             |
| `npm run format`       | Formata o código com o Prettier                |
| `npm run format:check` | Confere a formatação sem alterar arquivos      |
| `npm test`             | Roda os testes (Vitest)                        |
| `npm run coverage`     | Testes com cobertura v8 (texto, HTML e `lcov`) |
