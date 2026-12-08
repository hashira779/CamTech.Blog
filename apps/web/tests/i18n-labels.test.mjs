import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { localizeCategory, localizeDesk } from "../src/lib/i18n-labels.ts";

test("i18n-labels has no 'use client' directive so Server Components can import it", () => {
  const source = readFileSync(new URL("../src/lib/i18n-labels.ts", import.meta.url), "utf8");
  assert.ok(!/^\s*["']use client["']/.test(source), "i18n-labels.ts must remain server-safe");
});

test("localizeDesk resolves all four news desks in EN and KM", () => {
  assert.equal(localizeDesk("KH", "en").href, "/cambodia");
  assert.equal(localizeDesk("KH", "km").label, "កម្ពុជា");
  assert.equal(localizeDesk("TH", "en").code, "TH");
  assert.equal(localizeDesk("ASEAN", "en").code, "ASEAN");
  assert.equal(localizeDesk("WORLD", "en").href, "/world");
});

test("localizeCategory translates known categories into Khmer and falls back cleanly", () => {
  assert.equal(localizeCategory("Technology", "km"), "បច្ចេកវិទ្យា");
  assert.equal(localizeCategory("Custom", "km", "ប្រភេទពិសេស"), "ប្រភេទពិសេស");
  assert.equal(localizeCategory("Technology", "en"), "Technology");
});
