import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const metaDescription = require("../src/utils/filters/metaDescription.js");
const visibleLength = (s) => Array.from(s.replace(/&(amp|lt|gt|quot);/g, "x")).length;

test("short text is kept as is, whitespace collapsed", () => {
    assert.equal(metaDescription("  Hello\n\n   world  "), "Hello world");
});

test("long text is cut at a word boundary with an ellipsis, max 160 chars", () => {
    const text = "word ".repeat(100);
    const out = metaDescription(text);
    assert.ok(out.endsWith("word…"));
    assert.ok(visibleLength(out) <= 160);
    assert.ok(visibleLength(out) >= 150);
});

test("entities are decoded before measuring and never cut in half", () => {
    const text = "a &amp; b ".repeat(40);
    const out = metaDescription(text);
    assert.ok(visibleLength(out) <= 160);
    assert.doesNotMatch(out, /&[a-z#0-9]*…$/);
    assert.doesNotMatch(out, /&(?!amp;|lt;|gt;|quot;)/);
});

test("quotes are escaped for use in an attribute", () => {
    assert.equal(metaDescription('Tagged "Cloud" &#39;x&#39;'), "Tagged &quot;Cloud&quot; 'x'");
});

test("one very long word falls back to a hard cut", () => {
    const out = metaDescription("x".repeat(300));
    assert.equal(visibleLength(out), 160);
    assert.ok(out.endsWith("…"));
});

test("non-string input gives an empty string", () => {
    assert.equal(metaDescription(undefined), "");
});

test("common named entities are decoded, unknown ones are kept intact", () => {
    assert.equal(metaDescription("a &middot; b &rarr; c &foo; d"), "a · b → c &foo; d");
});

test("the filter has no dependencies (CI runs npm test without npm ci)", async () => {
    const { readFile } = await import("node:fs/promises");
    const source = await readFile(new URL("../src/utils/filters/metaDescription.js", import.meta.url), "utf8");
    assert.doesNotMatch(source, /require\(/);
});

test("numeric references follow the HTML spec (Windows-1252 range, invalid code points)", () => {
    assert.equal(metaDescription("&#128; &#x93;hi&#x94; &#150; &#233; &#0; &#xD800;"), "€ “hi” – é \ufffd \ufffd");
});
