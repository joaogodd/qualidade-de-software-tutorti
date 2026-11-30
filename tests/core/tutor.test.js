import { describe, expect, it } from "vitest";
import { corrigirItem } from "../../src/core/tutor.js";

const itemCerto = { id: "RED-02", gabarito: "C" };
const itemErrado = { id: "RED-01", gabarito: "E" };

describe("corrigirItem (RF04, RF05, RN01)", () => {
  it("UT-01: gabarito C e resposta C é acerto", () => {
    expect(corrigirItem(itemCerto, "C")).toBe("acerto");
  });

  it("UT-02: gabarito E e resposta E é acerto", () => {
    expect(corrigirItem(itemErrado, "E")).toBe("acerto");
  });

  it("UT-03: gabarito C e resposta E é erro", () => {
    expect(corrigirItem(itemCerto, "E")).toBe("erro");
  });

  it("UT-04: gabarito E e resposta C é erro", () => {
    expect(corrigirItem(itemErrado, "C")).toBe("erro");
  });

  it.each([
    ["C", itemCerto],
    ["E", itemErrado],
  ])("UT-05: resposta B com gabarito %s é branco", (_gabarito, item) => {
    expect(corrigirItem(item, "B")).toBe("branco");
  });

  it.each(["X", "c", undefined])("UT-06: resposta %j lança TypeError", (resposta) => {
    expect(() => corrigirItem(itemCerto, resposta)).toThrow(TypeError);
  });

  it.each([{ gabarito: "B" }, { gabarito: "c" }, {}, null])(
    "contrato: gabarito inválido (%j) lança TypeError",
    (item) => {
      expect(() => corrigirItem(item, "C")).toThrow(TypeError);
    },
  );

  it("não altera o item recebido", () => {
    const item = Object.freeze({ ...itemCerto });
    expect(corrigirItem(item, "C")).toBe("acerto");
    expect(item).toEqual(itemCerto);
  });
});
