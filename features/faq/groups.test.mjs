import assert from "node:assert/strict";
import test from "node:test";
import { groupFaqs, searchFaqs } from "./groups.ts";

const pay = { id: 1, name: "Ödəniş", imageUrl: null };
const empty = { id: 2, name: "Boş", imageUrl: null };
const faqs = {
  categories: [pay, empty],
  items: [
    { id: 1, question: "Necə əlaqə saxlayım?", answer: "Yaz.", category: null },
    { id: 2, question: "Kartla ödəniş", answer: "Bəli, İstənilən kart.", category: pay },
  ],
};
const groups = groupFaqs(faqs, "Digər");
const found = (query) => searchFaqs(groups, query).flatMap((group) => group.items.map(({ id }) => id));

test("every question is in one group, empty categories are left out", () => {
  assert.deepEqual(groups.map(({ id, name, items }) => [id, name, items.length]), [
    ["faq-1", "Ödəniş", 1],
    ["faq-other", "Digər", 1],
  ]);
});

test("search works without Azerbaijani letters and in any word order", () => {
  assert.deepEqual(found("ODENIS kart"), [2]);
  assert.deepEqual(found("istenilen"), [2]);
  assert.deepEqual(found("elaqe"), [1]);
  assert.deepEqual(found("kart elaqe"), []);
  assert.deepEqual(found("  "), [2, 1]);
});
