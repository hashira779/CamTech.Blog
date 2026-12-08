import test from "node:test";
import assert from "node:assert/strict";
import { resolveToolGuide, TOOL_GUIDES } from "../src/lib/tool-guides.ts";
import { ALL_TOOLS, isRetiredToolSlug } from "../src/lib/tools-data.ts";

test("resolveToolGuide returns localized EN and KM copy for cv-builder", () => {
  const en = resolveToolGuide("cv-builder", "en");
  const km = resolveToolGuide("cv-builder", "km");

  assert.ok(en && km);
  assert.equal(en.steps.length, 3);
  assert.equal(km.steps.length, 3);
  assert.notEqual(en.title, km.title);
  assert.notEqual(en.note, km.note);
});

test("resolveToolGuide falls back to English cleanly for tools without KM guide overrides", () => {
  const km = resolveToolGuide("word-counter", "km");
  assert.ok(km);
  assert.ok(km.steps.length > 0);
  assert.equal(resolveToolGuide("nonexistent-slug", "en"), null);
});

test("policy-violating video downloader is retired and every active tool has a guide", () => {
  assert.equal(isRetiredToolSlug("universal-video-downloader"), true);
  assert.equal(TOOL_GUIDES["universal-video-downloader"], undefined);
  assert.equal(
    ALL_TOOLS.some((t) => isRetiredToolSlug(t.slug)),
    false,
    "Retired tools must not remain in ALL_TOOLS"
  );

  for (const tool of ALL_TOOLS) {
    const guide = resolveToolGuide(tool.slug, "en");
    assert.ok(guide, `Missing TOOL_GUIDES entry for ${tool.slug}`);
    assert.ok(guide.intro.length >= 40, `Intro too short for ${tool.slug}`);
    assert.ok(guide.steps.length >= 3, `Expected at least 3 steps for ${tool.slug}`);
    assert.ok(guide.note.length >= 20, `Note too short for ${tool.slug}`);
  }
});
