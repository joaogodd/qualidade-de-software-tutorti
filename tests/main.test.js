// @vitest-environment jsdom
import { describe, expect, it } from "vitest";

describe("main.js (fumaça do setup)", () => {
  it("monta o texto inicial em #app", async () => {
    document.body.innerHTML = '<main id="app"></main>';

    await import("../src/main.js");

    expect(document.querySelector("#app").textContent).toBe("TutorTI: em construção");
  });
});
