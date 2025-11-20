import { describe, it, expect } from "vitest";
import { cn } from "@/lib/utils";

describe("cn utility", () => {
  it("merges class names and removes falsy values", () => {
    const result = cn("text-base", false && "hidden", ["flex", "items-center"], undefined, "text-base");
    expect(result.split(" ").sort()).toEqual(["flex", "items-center", "text-base"].sort());
  });
});
