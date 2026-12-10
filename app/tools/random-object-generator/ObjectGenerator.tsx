'use client';

import { useState } from 'react';
import { Copy, CopyCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { pickWinners } from '../decision-maker/decisions';
import { categoryNames, objectPool } from './objects';

export default function ObjectGenerator() {
  const [category, setCategory] = useState('All');
  const [count, setCount] = useState(1);
  const [results, setResults] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const generate = () => setResults(pickWinners(objectPool(category), count));

  const copy = () => {
    if (!results.length) return;
    navigator.clipboard.writeText(results.join('\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success('Copied to clipboard!');
    }).catch(() => toast.error('Failed to copy.'));
  };

  const seg = (active: boolean) =>
    `px-3 py-1.5 text-sm rounded-md border transition-colors ${active ? 'bg-primary text-primary-foreground border-primary' : 'bg-transparent hover:bg-accent'}`;

  return (
    <div className="panel flex flex-col gap-5 max-w-2xl mx-auto w-full p-6 md:p-8">
      <div className="flex flex-col gap-1.5">
        <Label>Category</Label>
        <div className="flex flex-wrap gap-2">
          {['All', ...categoryNames].map((c) => (
            <button key={c} className={seg(category === c)} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="count">How many objects</Label>
        <select id="count" value={count}
          onChange={(e) => setCount(parseInt(e.target.value, 10))}
          className="h-9 w-fit rounded-md border border-input bg-transparent px-3 text-sm">
          {[1, 3, 5, 10, 15, 20].map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>

      <Button onClick={generate} className="w-full">
        <Sparkles className="mr-2 h-4 w-4" /> Generate Random Object{count > 1 ? 's' : ''}
      </Button>

      {results.length > 0 && (
        <div className="mt-1">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-medium">{category}</p>
            <Button variant="outline" size="sm" onClick={copy}>
              {copied ? <CopyCheck className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>
          {results.length === 1 ? (
            <div className="p-6 border rounded bg-card text-card-foreground text-center">
              <span className="text-3xl font-bold capitalize">{results[0]}</span>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {results.map((o) => (
                <div key={o} className="p-3 border rounded bg-card text-card-foreground font-semibold capitalize">{o}</div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
