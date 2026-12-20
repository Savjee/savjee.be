/**
 * Estimates the reading time of a piece of HTML content in minutes.
 * Code blocks are counted too, but at the same speed as prose.
 *
 * @param {string} html Rendered HTML content
 * @param {number} wordsPerMinute Average reading speed
 * @returns {number} Reading time in minutes (at least 1)
 */
module.exports = (html, wordsPerMinute = 230) => {
    if (typeof html !== "string") return 1;

    const text = html
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<[^>]+>/g, " ");

    const words = text.split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / wordsPerMinute));
};
