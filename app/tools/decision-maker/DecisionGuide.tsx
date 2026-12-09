import Link from 'next/link';

export default function DecisionGuide() {
  return (
    <section className="about">
      <div className="wrap">
        <h2 className="h2">How to use the decision maker</h2>
        <ol style={{ marginTop: 18, paddingLeft: 20, listStyle: 'decimal' }}>
          <li>Type your options, one per line or separated by commas. Or tap a preset like Left / Right.</li>
          <li>Set how many picks you want. Each option can win only once per round.</li>
          <li>Press Decide. The pick is made in your browser.</li>
          <li>Press Remove and pick again to take the winner off the list and draw the next one.</li>
        </ol>

        <h2 className="h2" style={{ marginTop: 36 }}>Ways to use it</h2>
        <ul style={{ marginTop: 18, paddingLeft: 20, listStyle: 'disc' }}>
          <li>
            <strong>Pick a winner.</strong> Paste the names from a giveaway or a class list and set picks to 1.
            To draw 1st, 2nd and 3rd place, set picks to 3.
          </li>
          <li>
            <strong>Pick a name from a list.</strong> Paste the names and press Decide. For groups, use the{' '}
            <Link href="/tools/random-team-generator">random team generator</Link>.
          </li>
          <li>
            <strong>Left or right.</strong> Use the Left / Right preset when you need a direction. Use{' '}
            <Link href="/tools/decision-maker/yes-or-no">yes or no</Link> for a quick answer.
          </li>
          <li>
            <strong>Take turns.</strong> Pick, remove, pick again until every option has had a go.
          </li>
          <li>
            <strong>Pick a letter or a number.</strong> Try the{' '}
            <Link href="/tools/random-letter-generator">random letter generator</Link> or the{' '}
            <Link href="/tools/random-number-generator">random number generator</Link>.
          </li>
        </ul>
      </div>
    </section>
  );
}
