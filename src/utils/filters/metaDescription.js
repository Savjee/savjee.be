// No dependencies on purpose: CI runs `npm test` without `npm ci`.

const ELLIPSIS = "…";

const NAMED_ENTITIES = {
    amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: "\u00a0",
    middot: "·", bull: "•", hellip: "…", mdash: "—", ndash: "–",
    rarr: "→", larr: "←", laquo: "«", raquo: "»",
    lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”",
    copy: "©", reg: "®", trade: "™", times: "×", deg: "°", euro: "€",
};

// Numeric references 128-159 map to Windows-1252, as in the HTML spec
const WINDOWS_1252 = {
    0x80: 0x20ac, 0x82: 0x201a, 0x83: 0x0192, 0x84: 0x201e, 0x85: 0x2026,
    0x86: 0x2020, 0x87: 0x2021, 0x88: 0x02c6, 0x89: 0x2030, 0x8a: 0x0160,
    0x8b: 0x2039, 0x8c: 0x0152, 0x8e: 0x017d, 0x91: 0x2018, 0x92: 0x2019,
    0x93: 0x201c, 0x94: 0x201d, 0x95: 0x2022, 0x96: 0x2013, 0x97: 0x2014,
    0x98: 0x02dc, 0x99: 0x2122, 0x9a: 0x0161, 0x9b: 0x203a, 0x9c: 0x0153,
    0x9e: 0x017e, 0x9f: 0x0178,
};

// Invalid code points (0, surrogates, > U+10FFFF) become U+FFFD, as in HTML
const decodeNumeric = (code) => {
    if (code === 0 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)) return "\ufffd";
    return String.fromCodePoint(WINDOWS_1252[code] ?? code);
};

// A private use code point stands in for a named entity we do not know,
// so it counts as one character and is put back untouched at the end.
const PLACEHOLDER_BASE = 0xf0000;

const escapeHtml = (s) => s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * Turns plain text (HTML already stripped) into a meta description.
 *
 * - HTML entities are decoded first, so the length is measured in visible
 *   characters and an entity can never be cut in half.
 * - Whitespace (newlines, indentation) is collapsed to single spaces.
 * - Text longer than `maxLength` is cut at the last word boundary and gets
 *   an ellipsis. The ellipsis counts towards `maxLength`.
 * - The result is escaped again, so it is safe inside an HTML attribute.
 *
 * @param {string} text Plain text, may contain HTML entities
 * @param {number} maxLength Maximum length in characters, ellipsis included
 * @returns {string} Escaped description of at most `maxLength` characters
 */
module.exports = (text, maxLength = 160) => {
    if (typeof text !== "string") return "";

    const unknown = [];
    let description = text
        .replace(/&(?:#(\d+)|#x([0-9a-f]+)|([a-z][a-z0-9]*));/gi, (entity, dec, hex, name) => {
            if (dec || hex) {
                return decodeNumeric(parseInt(dec || hex, dec ? 10 : 16));
            }
            if (Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, name)) {
                return NAMED_ENTITIES[name];
            }
            unknown.push(entity);
            return String.fromCodePoint(PLACEHOLDER_BASE + unknown.length - 1);
        })
        .replace(/\s+/g, " ")
        .trim();

    // Array.from counts code points, so emoji are not split in half
    const chars = Array.from(description);

    if (chars.length > maxLength) {
        const cut = chars.slice(0, maxLength).join("");
        const lastSpace = cut.lastIndexOf(" ");

        // Cut at a word boundary, unless that throws away too much text
        // (e.g. one very long word or URL).
        const base = lastSpace >= maxLength / 2
            ? cut.slice(0, lastSpace)
            : chars.slice(0, maxLength - ELLIPSIS.length).join("");

        description = base.replace(/[\s.,;:!?\-–—(\[{"'…]+$/u, "") + ELLIPSIS;
    }

    return escapeHtml(description).replace(/[\u{f0000}-\u{fffff}]/gu,
        (ch) => unknown[ch.codePointAt(0) - PLACEHOLDER_BASE] ?? ch);
};
