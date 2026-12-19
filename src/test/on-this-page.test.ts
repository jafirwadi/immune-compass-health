import { describe, expect, it } from "vitest";

import { pickActiveSection } from "@/components/site/OnThisPage";

const tops = (a: number, b: number, c: number) => [
  { id: "a", top: a },
  { id: "b", top: b },
  { id: "c", top: c },
];

describe("pickActiveSection", () => {
  it("has no active section before the first heading reaches the reading line", () => {
    expect(pickActiveSection(tops(400, 900, 1500), 264)).toBeNull();
  });

  it("activates a section when its heading reaches the reading line", () => {
    expect(pickActiveSection(tops(-300, 264, 900), 264)).toBe("b");
  });

  it("keeps the previous section while the next heading is still below the line", () => {
    expect(pickActiveSection(tops(-300, 265, 900), 264)).toBe("a");
  });

  it("activates the last section at the end of the page", () => {
    expect(pickActiveSection(tops(-900, -300, 600), 264, true)).toBe("c");
  });
});
