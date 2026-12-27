#!/usr/bin/env node
// Builds the Bible verse tool's verses.json. The verse text always comes from the source files, never from this script.
// Sources, both public domain: https://ebible.org/Scriptures/eng-kjv2006_vpl.zip (KJV) and .../engwebp_vpl.zip (World English Bible).
// Add a verse: put its reference under its themes below, unzip both files into one folder, then run
//   node scripts/bible-verses.mjs <folder>            writes verses.json
//   node scripts/bible-verses.mjs <folder> --check    fails if a stored verse differs from the sources
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = "app/tools/random-bible-verse-generator/verses.json";
const SOURCES = { kjv: "eng-kjv2006_vpl.txt", web: "engwebp_vpl.txt" };

const THEMES = {
  "Encouragement": "JOS 1:9, ISA 41:10, 2CO 4:16, 1TH 5:11, ROM 8:28, PSA 34:18, DEU 31:8",
  "Eternal Life": "JOH 3:16, JOH 10:28, JOH 17:3, 1JO 5:11, ROM 6:23, JOH 11:25, JOH 5:24",
  "Faith": "HEB 11:1, HEB 11:6, ROM 10:17, 2CO 5:7, MAR 11:24, JAM 2:17, GAL 2:20",
  "Family and Marriage": "GEN 2:24, EPH 5:25, EPH 6:1, PRO 22:6, PSA 127:3, JOS 24:15, PRO 18:22, COL 3:20",
  "Forgiveness": "EPH 4:32, COL 3:13, MAT 6:14, 1JO 1:9, PSA 103:12, ISA 1:18, LUK 6:37",
  "God's Guidance": "PRO 3:5-6, PSA 32:8, PSA 119:105, ISA 30:21, PRO 16:9, PSA 37:23, JOH 16:13",
  "God's Justice": "MIC 6:8, DEU 32:4, PSA 89:14, ISA 30:18, ROM 12:19, AMO 5:24, ISA 1:17",
  "God's Mercy": "LAM 3:22-23, EPH 2:4-5, PSA 103:8, HEB 4:16, TIT 3:5, PSA 86:5, MIC 7:18, LUK 6:36",
  "God's Promises": "JER 29:11, 2CO 1:20, JOS 21:45, NUM 23:19, HEB 10:23, PHI 4:19, ISA 55:11",
  "God's Protection": "PSA 91:1-2, PSA 46:1, PSA 121:7, 2TH 3:3, PRO 18:10, PSA 23:4, NAH 1:7",
  "Grace": "EPH 2:8, 2CO 12:9, JOH 1:16, ROM 5:8, 2CO 8:9, ROM 3:24, TIT 2:11",
  "Healing": "JER 17:14, PSA 147:3, ISA 53:5, JAM 5:15, PSA 103:2-3, JER 30:17, 1PE 2:24",
  "Hope": "ROM 15:13, ISA 40:31, PSA 42:11, LAM 3:24, 1PE 1:3, ROM 5:5, JER 29:11, ROM 8:25",
  "Humility": "PHI 2:3, JAM 4:10, 1PE 5:6, PRO 11:2, PRO 22:4, MAT 23:12, COL 3:12",
  "Joy": "NEH 8:10, PSA 16:11, PHI 4:4, JOH 15:11, PSA 118:24, PSA 30:5, GAL 5:22-23, PSA 126:5",
  "Love": "1CO 13:4, 1CO 13:13, 1JO 4:8, 1JO 4:19, JOH 13:34, JOH 15:13, ROM 8:38-39, PRO 17:17, JOH 3:16",
  "Obedience": "JOH 14:15, 1SA 15:22, JAM 1:22, LUK 11:28, ACT 5:29, 1JO 5:3, ECC 12:13",
  "Overcoming Fear": "2TI 1:7, PSA 27:1, PSA 56:3, ISA 43:1, 1JO 4:18, PSA 34:4, HEB 13:6, ISA 41:13, JOS 1:9",
  "Patience": "ROM 12:12, PSA 37:7, PSA 27:14, ECC 7:8, PRO 14:29, JAM 1:19, PSA 40:1, EPH 4:2",
  "Peace": "JOH 14:27, PHI 4:6-7, ISA 26:3, JOH 16:33, COL 3:15, MAT 5:9, NUM 6:24-26, ROM 12:18, PSA 4:8",
  "Perseverance": "GAL 6:9, JAM 1:12, HEB 12:1, ROM 5:3-4, PHI 3:13-14, 2TI 4:7, JAM 1:2-3, 1CO 15:58",
  "Prayer": "1TH 5:17, MAT 7:7, MAT 6:6, JAM 5:16, PSA 145:18, 1JO 5:14, JER 33:3",
  "Repentance": "ACT 3:19, 2CH 7:14, LUK 15:7, JOE 2:13, 2PE 3:9, PSA 51:10, PSA 51:17",
  "Salvation": "ROM 10:9, ACT 4:12, JOH 14:6, ACT 16:31, ROM 1:16, ROM 10:13, LUK 19:10, EPH 2:8",
  "Serving Others": "MAR 10:45, GAL 5:13, 1PE 4:10, MAT 25:40, GAL 6:2, HEB 13:16, ACT 20:35, PHI 2:4",
  "Spiritual Warfare": "EPH 6:11-12, JAM 4:7, 1PE 5:8, 2CO 10:4, ROM 8:37, 1JO 4:4, 1TI 6:12, ROM 12:21",
  "Strength": "PHI 4:13, ISA 40:29, PSA 28:7, EPH 6:10, PSA 18:2, EXO 15:2, PSA 73:26, 1CH 16:11",
  "Thankfulness": "1TH 5:18, PSA 107:1, PSA 100:4, COL 3:17, 1CO 15:57, HEB 12:28, JAM 1:17",
  "Trust in God": "PSA 37:5, PSA 9:10, ISA 26:4, JER 17:7, PSA 118:8, PSA 20:7, PRO 29:25, PRO 3:5-6",
  "Wisdom": "JAM 1:5, PRO 9:10, PRO 4:7, PRO 3:13, PRO 2:6, JAM 3:17, PRO 13:20, PSA 90:12, PRO 19:20",
};

const BOOKS = {
  GEN: "Genesis", EXO: "Exodus", NUM: "Numbers", DEU: "Deuteronomy", JOS: "Joshua", "1SA": "1 Samuel", "1CH": "1 Chronicles", "2CH": "2 Chronicles",
  NEH: "Nehemiah", PSA: "Psalm", PRO: "Proverbs", ECC: "Ecclesiastes", ISA: "Isaiah", JER: "Jeremiah", LAM: "Lamentations", JOE: "Joel",
  AMO: "Amos", MIC: "Micah", NAH: "Nahum", MAT: "Matthew", MAR: "Mark", LUK: "Luke", JOH: "John", ACT: "Acts", ROM: "Romans",
  "1CO": "1 Corinthians", "2CO": "2 Corinthians", GAL: "Galatians", EPH: "Ephesians", PHI: "Philippians", COL: "Colossians", "1TH": "1 Thessalonians",
  "2TH": "2 Thessalonians", "1TI": "1 Timothy", "2TI": "2 Timothy", TIT: "Titus", HEB: "Hebrews", JAM: "James", "1PE": "1 Peter", "2PE": "2 Peter", "1JO": "1 John",
};

const [dir, flag] = process.argv.slice(2);
if (!dir) throw new Error("Usage: node scripts/bible-verses.mjs <folder with the two _vpl.txt files> [--check]");

// Drops paragraph signs, and the brackets the KJV file puts around words its translators added. The words stay.
// The KJV file also splits two words that the printed text joins (Colossians 3:17, 1 Timothy 6:12).
const clean = (text) =>
  text.replace(/¶/g, "").replace(/[[\]]/g, "").replace(/\s+/g, " ").replace("what soever", "whatsoever").replace("where unto", "whereunto").trim();

// The files put a Psalm's heading ("A Psalm of David.") in front of its first verse.
const HEADING = /^(?:(?:For|To) the chief musician[^.]*\.|(?:A Psalm )?(?:by|of) (?:David|the sons of Korah)\.|According to \w+\.)\s*/i;
function dropHeading(text) {
  const rest = text.replace(HEADING, "");
  return rest === text ? text : dropHeading(rest);
}

// A verse from the middle of a speech has only one of its two quote marks.
function closeQuotes(text) {
  const opened = text.search(/”/) >= 0 && !text.slice(0, text.search(/”/)).includes("“") ? `“${text}` : text;
  return opened.lastIndexOf("“") > opened.lastIndexOf("”") ? `${opened}”` : opened;
}

const load = (file) =>
  new Map(
    readFileSync(join(dir, file), "utf8").split(/\r?\n/).filter(Boolean).map((line) => {
      const [, ref, text] = line.match(/^(\S+ \d+:\d+) (.*)$/);
      return [ref, clean(text)];
    }),
  );
const bibles = Object.fromEntries(Object.entries(SOURCES).map(([name, file]) => [name, load(file)]));

function passage(bible, ref) {
  const [, chapter, first, last = first] = ref.match(/^(\S+ \d+):(\d+)(?:-(\d+))?$/);
  const verses = [];
  for (let n = Number(first); n <= Number(last); n++) {
    const text = bible.get(`${chapter}:${n}`);
    if (!text) throw new Error(`${chapter}:${n} is not in the source`);
    verses.push(text);
  }
  return closeQuotes(dropHeading(verses.join(" ")));
}

const themesByRef = new Map();
for (const [theme, refs] of Object.entries(THEMES)) for (const ref of refs.split(", ")) themesByRef.set(ref, [...(themesByRef.get(ref) ?? []), theme]);

const verses = [...themesByRef].map(([ref, themes]) => {
  const [code, place] = ref.split(" ");
  if (!BOOKS[code]) throw new Error(`No book name for ${code}`);
  return { book: BOOKS[code], place, themes, kjv: passage(bibles.kjv, ref), web: passage(bibles.web, ref) };
});
const json = `[\n${verses.map((v) => `  ${JSON.stringify(v)}`).join(",\n")}\n]\n`;

if (flag === "--check") {
  if (readFileSync(OUT, "utf8") !== json) throw new Error(`${OUT} differs from the sources`);
  console.log(`bible-verses ok: ${verses.length} verses match both sources`);
} else {
  writeFileSync(OUT, json);
  console.log(`${verses.length} verses -> ${OUT}`);
}
