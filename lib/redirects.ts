const PHONE = "/tools/random-phone-number-generator";
const QR = "/tools/random-qr-code-generator";
const BIBLE = "/tools/random-bible-verse-generator";

const REMOVED_POSTS: Record<string, string> = {
  "why-businesses-need-random-phone-number-generator": PHONE,
  "how-data-privacy-tools-protect-your-identity": PHONE,
  "when-to-use-random-phone-number-generator-guide": PHONE,
  "copy-paste-html-templates-embed-qr-codes": QR,
  "custom-qr-code-generator-guide": QR,
  "free-qr-code-maker-guide": QR,
  "free-qr-code-templates-flyers-cards-menus": QR,
  "generate-qr-codes-online-beginners-guide": QR,
  "qr-code-creator-guide": QR,
  "qr-code-use-cases-by-industry": QR,
  "qr-codes-are-evolving-statistics": QR,
  "why-qr-codes-fail-how-to-make-them-work": QR,
  "burial-vs-cremation-bible-guide": BIBLE,
  "what-does-the-bible-say-about-cremation": BIBLE,
  "christian-cremation-views": BIBLE,
};

const REMOVED_PAGES: Record<string, string> = {
  "/words-that-end-in/q": "/words-that-end-in",
};

export function redirectTarget(pathname: string): string | null {
  const path = pathname.replace(/\/$/, "");
  if (REMOVED_PAGES[path]) return REMOVED_PAGES[path];
  const m = path.match(/^\/blog\/([^/]+)$/);
  return (m && REMOVED_POSTS[m[1]]) || null;
}
