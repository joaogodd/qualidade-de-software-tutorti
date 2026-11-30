import {
  GABARITOS_VALIDOS,
  RESPOSTA_EM_BRANCO,
  RESPOSTAS_VALIDAS,
  RESULTADOS,
} from "./constantes.js";

/**
 * Corrige a resposta do aluno a um item Certo/Errado (RF04, RF05, RN01).
 *
 * @param {{ gabarito: "C" | "E" }} item item do banco de questões
 * @param {"C" | "E" | "B"} resposta Certo, Errado ou Branco
 * @returns {"acerto" | "erro" | "branco"}
 * @throws {TypeError} se a resposta estiver fora de RESPOSTAS_VALIDAS ou o gabarito for inválido
 */
export function corrigirItem(item, resposta) {
  if (!RESPOSTAS_VALIDAS.includes(resposta)) {
    throw new TypeError(`Resposta inválida: ${String(resposta)}`);
  }
  if (!GABARITOS_VALIDOS.includes(item?.gabarito)) {
    throw new TypeError(`Gabarito inválido: ${String(item?.gabarito)}`);
  }
  if (resposta === RESPOSTA_EM_BRANCO) {
    return RESULTADOS.branco;
  }
  return resposta === item.gabarito ? RESULTADOS.acerto : RESULTADOS.erro;
}
