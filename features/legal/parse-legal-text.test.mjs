// Run: node --test features/legal/parse-legal-text.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseLegalText } from "./parse-legal-text.ts";

test("numbered document: titles, joined lines, nested clauses", () => {
  const [first, second] = parseLegalText(
    "Siyasət\n\n  1. Ümumi məlumat\n\n   1.1 Birinci\n   sətir.\n   1.1.1 Alt bənd;\n\n 2. Əlaqə?\n\n Poçt: a@b.az\n Nömrə: 12",
  );
  assert.equal(first.title, "Ümumi məlumat");
  assert.deepEqual(first.blocks, [
    { marker: "1.1", level: 0, text: "Birinci sətir." },
    { marker: "1.1.1", level: 1, text: "Alt bənd;" },
  ]);
  assert.equal(second.number, "2");
  assert.deepEqual(second.blocks.map((block) => block.text), ["Poçt: a@b.az", "Nömrə: 12"]);
});

test("document without numbered titles: capitals, definitions, lists", () => {
  const [terms, rules] = parseLegalText(
    "Şərtlər\n\nANLAYIŞLAR\n\nSeans – bir gün;\nQR Kod – kod;\nQaydalar\n\n1)Birinci:\na)hərf\n1.Bronze – 12 giriş\n\nSon cümlə.",
  );
  assert.equal(terms.title, "Anlayışlar");
  assert.deepEqual(terms.blocks[0], { level: 0, term: "Seans", text: "bir gün;" });
  assert.equal(rules.title, "Qaydalar");
  assert.deepEqual(rules.blocks.map((block) => [block.marker, block.level]), [["1)", 0], ["a)", 1], ["1.", 2], [undefined, 0]]);
});

test("one line of text stays readable", () => {
  assert.deepEqual(parseLegalText("Sizin məxfiliyiniz vacibdir...").flatMap((section) => section.blocks), [
    { level: 0, text: "Sizin məxfiliyiniz vacibdir..." },
  ]);
});
