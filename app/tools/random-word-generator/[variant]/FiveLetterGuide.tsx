import Link from 'next/link';

export default function FiveLetterGuide() {
  return (
    <section className="about">
      <div className="wrap">
        <h2 className="h2">Random 5 letter words for Wordle</h2>
        <p style={{ marginTop: 18, maxWidth: '70ch' }}>
          Wordle asks you to find a five-letter word in six guesses, once a day (
          <a href="https://www.nytimes.com/games/wordle/index.html" rel="noopener noreferrer">
            play on The New York Times
          </a>
          ). This generator gives you random five-letter words from a list of common English words. Use it to
          practice, to make your own word puzzles, or to get ideas for a first guess. It is not the official
          Wordle answer list.
        </p>

        <h3 style={{ marginTop: 28, fontWeight: 600, fontSize: 18 }}>How to pick a starting word</h3>
        <ul style={{ marginTop: 12, paddingLeft: 20, listStyle: 'disc', maxWidth: '70ch' }}>
          <li>Pick a word with five different letters, so each guess tests five letters.</li>
          <li>Prefer words with common letters and a few vowels, like <strong>slate</strong> or <strong>stare</strong>.</li>
          <li>Generate a few at once, drop the ones with repeated letters, and keep one you like.</li>
        </ul>

        <h3 style={{ marginTop: 28, fontWeight: 600, fontSize: 18 }}>Browse 5 letter words by first letter</h3>
        <p style={{ marginTop: 12, maxWidth: '70ch' }}>
          Need a five-letter word that starts with a certain letter? Open a word list, like{' '}
          <Link href="/words-that-start-with/s">words that start with S</Link>,{' '}
          <Link href="/words-that-start-with/m">words that start with M</Link> or{' '}
          <Link href="/words-that-start-with/c">words that start with C</Link>. Each list has a 5-letter group.
          For other lengths, try the <Link href="/tools/random-word-generator/4-letter">4-letter word generator</Link>.
        </p>

        <h3 style={{ marginTop: 28, fontWeight: 600, fontSize: 18 }}>FAQ</h3>
        <h4 style={{ marginTop: 12, fontWeight: 600 }}>How do I generate a random five letter word?</h4>
        <p style={{ maxWidth: '70ch' }}>Press Generate. The length is already set to 5. Change the count to get more words.</p>
        <h4 style={{ marginTop: 12, fontWeight: 600 }}>Can I use these words in Wordle?</h4>
        <p style={{ maxWidth: '70ch' }}>
          You can use them as guesses or practice words. Wordle picks its own daily answer, and this tool does not know it. Some words here may not be accepted as a guess.
        </p>
      </div>
    </section>
  );
}
