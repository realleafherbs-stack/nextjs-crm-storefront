import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./globals.css", import.meta.url), "utf8");

describe("mobile checkout form fields", () => {
  it("uses at least 16px text so iPhones do not zoom into the field and leave the page cut off", () => {
    expect(css).toMatch(
      /@media\s*\(max-width:\s*900px\)\s*\{\s*\.checkout-page__field input,\s*\.checkout-page__field textarea\s*\{[^}]*font-size:\s*16px[^}]*\}\s*\}/,
    );
  });
});
