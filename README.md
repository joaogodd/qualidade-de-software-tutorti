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

## Integração contínua

O workflow [.github/workflows/ci.yml](.github/workflows/ci.yml) roda em todo PR e em todo push em
`main` e `develop`: ESLint, Prettier, Vitest com cobertura e análise do SonarQube Cloud.

Configuração do SonarQube Cloud (uma vez, por quem administra o repositório):

1. Entrar em [sonarcloud.io](https://sonarcloud.io) com o GitHub e importar este repositório.
2. Em Administration › Analysis Method, desligar a análise automática.
3. Gerar um token e salvá-lo em Settings › Secrets and variables › Actions com o nome `SONAR_TOKEN`.
4. Conferir se `sonar.organization` e `sonar.projectKey` em
   [sonar-project.properties](sonar-project.properties) batem com os do SonarQube Cloud.

Sem o `SONAR_TOKEN`, o CI pula a análise e mostra um aviso; lint e testes continuam valendo.
