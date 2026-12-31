// No dependencies on purpose: CI runs `npm test` without `npm ci`.

const ELLIPSIS = "…";

const NAMED_ENTITIES = {
    amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: "\u00a0",
    middot: "·", bull: "•", hellip: "…", mdash: "—", ndash: "–",
    rarr: "→", larr: "←", laquo: "«", raquo: "»",
    lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”",
    copy: "©", reg: "®", trade: "™", times: "×", deg: "°", euro: "€",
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
                const code = parseInt(dec || hex, dec ? 10 : 16);
                return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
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
