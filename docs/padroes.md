# Padrões de codificação do TutorTI

Todo código que entra em `develop` segue estas regras. Sempre que possível, a regra é cobrada por uma
ferramenta no CI (ESLint, Prettier ou SonarQube Cloud); o que nenhuma ferramenta cobra é conferido
no code review, com a ajuda do checklist do PR.

## Regras de Clean Code

| #   | Regra                                                                                       | Por quê                                                                                                       | Cobrada por                                               |
| --- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| 1   | Nomes descritivos em português (`calcularNotaLiquida`, não `calc`)                          | O código usa o mesmo vocabulário dos requisitos (RF, RN) e das HTAs, então a rastreabilidade se lê no código  | Code review                                               |
| 2   | Uma responsabilidade por função; regras de negócio só em `src/core`, sem acesso ao DOM      | Funções puras no core são testáveis sem navegador; a interface só chama o core                                | Code review                                               |
| 3   | Função com até 30 linhas                                                                    | Função curta cabe na tela e faz uma coisa só                                                                  | `max-lines-per-function` (aviso)                          |
| 4   | Complexidade ciclomática de até 10 por função                                               | É o limite do critério de manutenibilidade (ISO/IEC 25010); acima disso o número de caminhos a testar explode | `complexity` (erro)                                       |
| 5   | No máximo 3 níveis de aninhamento; preferir retorno antecipado a `if` dentro de `if`        | Aninhamento profundo esconde o caminho feliz e dificulta a leitura                                            | `max-depth` (erro)                                        |
| 6   | Sem números mágicos: usar constantes nomeadas de `src/core/constantes.js` (`PONTOS.acerto`) | A regra de pontuação muda em um lugar só, e o nome explica o valor                                            | `no-magic-numbers` (aviso)                                |
| 7   | `const` por padrão, nunca `var`                                                             | Deixa claro o que não muda e evita o escopo de função do `var`                                                | `prefer-const`, `no-var` (erro)                           |
| 8   | Comparação sempre com `===` e `!==`                                                         | Evita conversões implícitas de tipo (`"1" == 1`)                                                              | `eqeqeq` (erro)                                           |
| 9   | Sem código comentado nem `console.log` esquecido                                            | O histórico do Git guarda o código antigo; log solto polui o console do aluno                                 | SonarQube Cloud (código comentado) e `no-console` (aviso) |
| 10  | Formatação automática                                                                       | Ninguém discute espaço e aspas no review, e o diff mostra só o que mudou de fato                              | Prettier (`npm run format:check` no CI)                   |
| 11  | Erros de entrada inválida viram exceção com tipo certo (`TypeError`, `RangeError`, `Error`) | O contrato da função (seção 5 do plano) diz o que é inválido, e o teste prova                                 | Code review + testes unitários                            |
| 12  | Commits no padrão Conventional Commits                                                      | O histórico vira evidência de rastreabilidade e se lê por tipo de mudança                                     | Code review                                               |

As regras 3, 6 e 9 (`no-console`) são avisos, não erros: o CI passa, mas o revisor deve pedir a correção. Nos testes
(`tests/**`) essas duas regras ficam desligadas, porque blocos `describe` são longos por natureza e os
valores esperados dos casos (UT-xx) são literais de propósito. Nos arquivos `*.config.js` e em
`src/core/constantes.js`, `no-magic-numbers` também fica desligada, porque é ali que os números
ganham nome.

## Testes

- Todo caso previsto no plano de testes começa com o seu ID (`UT-01`, `IT-03`, `VT-02`), para ligar
  o teste ao requisito. Casos extras (contrato, fumaça) descrevem o que provam no nome.
- Testes unitários ficam em `tests/core/`, de integração em `tests/data/` e de tela em `tests/views/`.
- Metas de cobertura: `src/core` com 100% de linhas (mínimo aceito 80%) e total de no mínimo 70%.

## Gerência de configuração (GitFlow simplificado)

- `main`: versão entregue ao professor. Recebe PR de `develop` ao fim de cada fase, com tag `v0.F`
  (ex.: `v0.2` no fim da F2).
- `develop`: integração. Só recebe código por PR.
- `feature/<número-da-issue>-<nome>` e `fix/<número-da-issue>-<nome>`: uma branch por issue, criada a
  partir de `develop`.
- Todo trabalho nasce de uma issue, e o PR cita a issue com `Closes #<número>`.
- Proteção de branch em `main` e `develop`: exigir PR e o check de CI "Lint, cobertura e SonarQube
  Cloud" verde; push direto proibido, inclusive para administradores.
- Revisão: como o projeto é individual, não há aprovação obrigatória (0 aprovações). Todo PR recebe
  uma revisão registrada como comentários no próprio PR, com os achados e o commit que corrige cada
  um.

## Mensagens de commit

Formato `tipo(escopo opcional): descrição no imperativo, em português`. Tipos usados: `feat`, `fix`,
`test`, `docs`, `refactor`, `chore`.

```text
feat(core): calcula nota líquida no padrão Cebraspe (RF07)
test(core): casos UT-14 a UT-20 de calcularNotaLiquida
fix(s2): afasta botão Deixar em branco (P01, heurística 5)
refactor(core): divide montarSimulado para reduzir complexidade
docs: adiciona TA-01 executado em 06/12
chore(ci): adiciona análise do SonarQube Cloud
```
