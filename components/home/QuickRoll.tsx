'use client';

import { useState } from 'react';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const MODES = [
  { key: 'letter', label: 'Letter', roll: () => ALPHABET[Math.floor(Math.random() * 26)] },
  { key: 'number', label: '1 to 100', roll: () => String(1 + Math.floor(Math.random() * 100)) },
  { key: 'yesno', label: 'Yes or no', roll: () => (Math.random() < 0.5 ? 'Yes' : 'No') },
  { key: 'dice', label: 'Dice', roll: () => String(1 + Math.floor(Math.random() * 6)) },
] as const;

type ModeKey = (typeof MODES)[number]['key'];

export default function QuickRoll() {
  const [mode, setMode] = useState<ModeKey>('letter');
  const [result, setResult] = useState<string>('M');
  const [count, setCount] = useState(0);
  const current = MODES.find((m) => m.key === mode)!;

  return (
    <div className="quick-roll">
      <div className="qr-tabs" role="tablist" aria-label="What to roll">
        {MODES.map((m) => (
          <button
            key={m.key}
            type="button"
            role="tab"
            aria-selected={m.key === mode}
            className={`qr-tab${m.key === mode ? ' on' : ''}`}
            onClick={() => {
              setMode(m.key);
              setResult('?');
            }}
          >
            {m.label}
          </button>
        ))}
      </div>
      <output className="qr-out" aria-live="polite" key={count}>
        {result}
      </output>
      <button
        type="button"
        className="btn btn-accent qr-go"
        onClick={() => {
          setResult(current.roll());
          setCount((c) => c + 1);
        }}
      >
        Roll it <span className="arr">→</span>
      </button>
    </div>
  );
}
