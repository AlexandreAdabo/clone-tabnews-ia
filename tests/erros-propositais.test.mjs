import { expect, inject, test, vi } from "vitest";

const baseUrl = inject("baseUrl");
const variavelNaoUsada = 42;

test("usa um mock", () => {
  const funcaoFalsa = vi.fn(() => 200);

  expect(funcaoFalsa()).toBe(200);
});

test("tem um expect que nunca é executado", async () => {
  const response = await fetch(baseUrl);

  if (response.status === 999) {
    expect(response.status).toBe(999);
  }
});
