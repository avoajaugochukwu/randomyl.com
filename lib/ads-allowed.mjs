/**
 * Ads run only on pages open to Google. A 404 carries two robots tags, so any one can say no.
 * No tag at all means the page's tags are not in yet.
 * @param {string[]} robotsTags
 */
export const adsAllowed = (robotsTags) =>
  robotsTags.length > 0 && !robotsTags.some((content) => /noindex/i.test(content));
