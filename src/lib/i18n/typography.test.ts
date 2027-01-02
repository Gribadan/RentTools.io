import { describe, expect, it } from "vitest";
import { dayAndMonth, fullDay, monthName } from "./dates";
import { tie } from "./typography";

const shown = (text: string) => tie(text).replaceAll("\u00a0", "_");

describe("tie", () => {
  it("keeps Russian prepositions and numbers with the next word", () => {
    expect(shown("Я и не в доме, до 30 дней от «а б»")).toBe("Я_и_не_в_доме, до_30_дней от_«а_б»");
    expect(shown("которые вы добавили")).toBe("которые вы добавили");
  });
  it("keeps French punctuation with the word before it", () => {
    expect(shown("« Supprimer le compte » : oui ?")).toBe("«_Supprimer le compte_»_: oui_?");
  });
});

it("writes dates without the Russian year mark", () => {
  expect(fullDay("2027-01-02", "ru")).toBe("2 января 2027");
  expect(fullDay("2027-01-02", "de")).toBe("2. Januar 2027");
  expect(dayAndMonth("2027-01-02", "es")).toBe("2 de enero");
  expect(monthName("2027-01-02", "ru")).toBe("Январь");
});
