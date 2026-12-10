'use client';

import { useState } from 'react';
import { Copy, CopyCheck, Scale } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { PRESETS, parseOptions, pickWinners, removeOptions } from './decisions';

export interface DecisionPreset {
  mode?: 'options' | 'yesno' | 'names';
}

const YES_NO = ['Yes', 'No'];

export default function DecisionMaker({ preset }: { preset?: DecisionPreset } = {}) {
  const mode = preset?.mode ?? 'options';
  const names = mode === 'names';
  const [input, setInput] = useState('');
  const [result, setResult] = useState<string[]>([]);
  const [count, setCount] = useState(1);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const decide = () => {
    setError('');
    setCopied(false);

    if (mode === 'yesno') {
      setResult(pickWinners(YES_NO, 1));
      return;
    }

    const options = parseOptions(input);
    if (options.length < 2) {
      setResult([]);
      setError('Please enter at least two options, one per line.');
      return;
    }
    setResult(pickWinners(options, count));
  };

  const removeAndRepick = () => {
    const rest = removeOptions(input, result);
    setInput(rest);
    const options = parseOptions(rest);
    if (options.length < 2) {
      setResult([]);
      setError('Only one option left. Add more options to keep going.');
      return;
    }
    setResult(pickWinners(options, count));
  };

  const copy = () => {
    if (result.length === 0) return;
    navigator.clipboard.writeText(result.join(', ')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success('Copied to clipboard!');
    }).catch(() => toast.error('Failed to copy.'));
  };

  return (
    <div className="panel flex flex-col gap-5 max-w-2xl mx-auto w-full p-6 md:p-8">
      {mode !== 'yesno' && (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="options">{names ? 'Paste your names (one per line)' : 'Enter your options (one per line)'}</Label>
          <Textarea
            id="options"
            rows={6}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={'Pizza\nSushi\nTacos\nBurgers'}
          />
          <div className="flex flex-wrap gap-2">
            {!names && PRESETS.map((p) => (
              <Button
                key={p.label}
                variant="outline"
                size="sm"
                onClick={() => setInput(p.options.join('\n'))}
              >
                {p.label}
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Label htmlFor="winners">{names ? 'How many names?' : 'How many picks?'}</Label>
            <input
              id="winners"
              type="number"
              min={1}
              value={count}
              onChange={(e) => setCount(Math.max(1, Number(e.target.value) || 1))}
              className="w-20 rounded border px-2 py-1 text-sm bg-background"
            />
          </div>
        </div>
      )}

      <Button onClick={decide} className="w-full">
        <Scale className="mr-2 h-4 w-4" /> {names ? 'Pick a name' : 'Decide'}
      </Button>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {result.length > 0 && (
        <div className="mt-1">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-medium">{result.length > 1 ? 'The picks are' : names ? 'The name is' : 'The decision is'}</p>
            <Button variant="outline" size="sm" onClick={copy}>
              {copied ? <CopyCheck className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>
          <div className="p-6 border rounded bg-card text-card-foreground text-center">
            {result.length === 1 ? (
              <span className="text-5xl font-bold break-words">{result[0]}</span>
            ) : (
              <ol className="text-2xl font-bold break-words list-decimal list-inside text-left">
                {result.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ol>
            )}
          </div>
          {mode !== 'yesno' && (
            <Button variant="outline" size="sm" className="mt-2" onClick={removeAndRepick}>
              Remove {result.length > 1 ? 'these' : 'this'} and pick again
            </Button>
          )}
          <p className="mt-2 text-sm text-muted-foreground text-center">
            Not happy? Click Decide again.
          </p>
        </div>
      )}
    </div>
  );
}
