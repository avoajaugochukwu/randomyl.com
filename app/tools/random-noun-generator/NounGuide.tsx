import Link from 'next/link';

const ROWS = [
  { type: 'Concrete noun', rule: 'You can see, hear, smell, taste or touch it.', examples: 'apple, bridge, dog, thunder, perfume' },
  { type: 'Abstract noun', rule: 'An idea, feeling or quality. You cannot touch it.', examples: 'freedom, courage, honesty, anger, childhood' },
];

export default function NounGuide() {
  return (
    <section className="about">
      <div className="wrap">
        <h2 className="h2">Abstract noun vs concrete noun</h2>
        <p style={{ marginTop: 18, maxWidth: '70ch' }}>
          A concrete noun names something you can notice with your senses. An abstract noun names something you
          cannot. Ask for either one in the box above, like &quot;10 abstract nouns&quot; or &quot;8 concrete nouns&quot;.
        </p>
        <table style={{ marginTop: 18, borderCollapse: 'collapse', maxWidth: '70ch', width: '100%' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: 8 }}>Type</th>
              <th style={{ textAlign: 'left', padding: 8 }}>Test</th>
              <th style={{ textAlign: 'left', padding: 8 }}>Examples</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.type} style={{ borderTop: '1px solid var(--line, #ddd)' }}>
                <td style={{ padding: 8 }}>{r.type}</td>
                <td style={{ padding: 8 }}>{r.rule}</td>
                <td style={{ padding: 8 }}>{r.examples}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3 style={{ marginTop: 28, fontWeight: 600, fontSize: 18 }}>Quick test</h3>
        <p style={{ marginTop: 12, maxWidth: '70ch' }}>
          Can you put it in a box? A &quot;chair&quot; fits. &quot;Kindness&quot; does not. So chair is concrete and
          kindness is abstract. Some words work both ways. &quot;Music&quot; is heard, but it is an idea too, so check the
          context.
        </p>
        <h3 style={{ marginTop: 28, fontWeight: 600, fontSize: 18 }}>Need other word types?</h3>
        <p style={{ marginTop: 12, maxWidth: '70ch' }}>
          For plain words of any kind, use the <Link href="/tools/random-word-generator">random word generator</Link>.
          For action words, open the <Link href="/tools/random-adjective-generator">random adjective generator</Link> and switch it to verbs.
        </p>
      </div>
    </section>
  );
}
