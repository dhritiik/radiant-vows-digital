import { expect, it } from "vitest";
import { designs } from "@/data/designs";

it("every design has a picture and opens its own invite", () => {
  expect(new Set(designs.map((d) => d.url)).size).toBe(designs.length);
  for (const d of designs) {
    expect(d.still, d.invite).toBeTruthy();
    expect(new URL(d.url).searchParams.get("invite")).toBe(d.invite);
  }
});
