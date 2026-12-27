# Randomyl voice

## Who it's for
People who need a random thing right now and don't want to think about it:
- game-night hosts (truth or dare, would you rather, trivia, never have I ever)
- teachers and coaches (split a class into teams, pick a letter, draw a word)
- word-game players (Wordle, Scrabble, Scattergories)
- developers and testers who need fake phone numbers or sample data

## Tone
A friend who runs game night and also writes test scripts. Quick, dry, a bit playful. Gets out of the way so the tool does the work.

## Do / don't
- Do lead with what the tool gives you, in one short line. Don't open with "Welcome to" or a mission statement.
- Do use real examples ("+1 (212) 555-0147", "a 5-letter word starting with S"). Don't use vague claims like "powerful", "seamless", "streamline".
- Do say who a page helps: a class, a party, a QA ticket. Don't say "businesses, freelancers and professionals".
- Do keep one joke per page at most, and keep it short. Don't stack puns or exclamation marks.
- Do write short sentences in plain words. Don't use em dashes, "delve", "unlock", "leverage", "elevate" or "game-changer".

## House facts
- Free, no sign-up, works on phones.
- Every generator runs in the browser. None use AI.
- Bible verses come from `verses.json`, made from the public-domain KJV and World English Bible by `scripts/bible-verses.mjs`. Never type one by hand.
- Fake phone numbers come only from blocks a regulator reserves for fiction (`app/tools/random-phone-number-generator/numbers.ts`). They are for testing and mock data, never for signing up or calling people.
