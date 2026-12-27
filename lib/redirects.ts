import { START_LETTERS } from "./wordListIndex";

const PHONE = "/tools/random-phone-number-generator";
const QR = "/tools/random-qr-code-generator";
const FAKE_PHONE_GUIDE = "/blog/how-to-generate-random-phone-numbers";
const BIBLE = "/tools/random-bible-verse-generator";

const REMOVED_POSTS: Record<string, string> = {
  "why-businesses-need-random-phone-number-generator": PHONE,
  "how-data-privacy-tools-protect-your-identity": PHONE,
  "when-to-use-random-phone-number-generator-guide": PHONE,
  "what-is-a-random-phone-number-generator-and-how-does-it-work": FAKE_PHONE_GUIDE,
  "free-fake-phone-number-generator-for-testing": FAKE_PHONE_GUIDE,
  "how-to-create-a-fake-phone-number": FAKE_PHONE_GUIDE,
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

const REMOVED_VARIANTS: Record<string, string[]> = {
  "random-number-generator": ["1-5", "1-3", "1-50", "1-20", "1-6", "1-2"],
  "random-word-generator": ["3-letter", "4-letter", "6-letter", "7-letter"],
  "pictionary-word-generator": ["for-kids", "for-adults", "charades", "charades-for-adults"],
  "random-team-generator": ["groups"],
  "decision-maker": ["yes-or-no"],
  "random-adjective-generator": ["verbs", "adverbs"],
};

function removedVariant(path: string): string | null {
  const m = path.match(/^\/tools\/([^/]+)\/([^/]+)$/);
  return m && REMOVED_VARIANTS[m[1]]?.includes(m[2]) ? `/tools/${m[1]}` : null;
}

const START_HUB = "/words-that-start-with";

function removedWordList(path: string): string | null {
  if (path === "/words-that-end-in" || /^\/words-that-end-in\/[a-z]$/.test(path)) return START_HUB;
  const m = path.match(/^\/words-that-start-with\/([a-z])$/);
  return m && !START_LETTERS.includes(m[1]) ? START_HUB : null;
}

export function redirectTarget(pathname: string): string | null {
  const path = pathname.replace(/\/$/, "");
  const moved = removedWordList(path) ?? removedVariant(path);
  if (moved) return moved;
  const m = path.match(/^\/blog\/([^/]+)$/);
  return (m && REMOVED_POSTS[m[1]]) || null;
}
