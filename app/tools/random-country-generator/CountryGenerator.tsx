'use client';

import { useState } from 'react';
import { Copy, CopyCheck, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Country, countryPool, pickCountries, regions } from './countries';

const MAX = 20;

function firstLetters(pool: Country[]): string[] {
  return [...new Set(pool.map((c) => c.name[0]))].sort();
}

export default function CountryGenerator() {
  const [region, setRegion] = useState<string>('all');
  const [letter, setLetter] = useState<string>('any');
  const [count, setCount] = useState(1);
  const [quiz, setQuiz] = useState(false);
  const [results, setResults] = useState<Country[]>([]);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [copied, setCopied] = useState(false);

  const letters = firstLetters(countryPool(region, 'any'));
  const activeLetter = letters.includes(letter) ? letter : 'any';
  const matches = countryPool(region, activeLetter).length;

  const generate = () => {
    setResults(pickCountries(region, activeLetter, Math.max(1, Math.min(count, MAX))));
    setRevealed(new Set());
  };

  const reveal = (i: number) => setRevealed((prev) => new Set(prev).add(i));

  const copy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success('Copied to clipboard!');
    }).catch(() => toast.error('Failed to copy.'));
  };

  return (
    <div className="panel flex flex-col gap-5 max-w-2xl mx-auto w-full p-6 md:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="region">Continent</Label>
          <select id="region" value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm">
            <option value="all">All continents</option>
            {regions.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="letter">Starts with</Label>
          <select id="letter" value={activeLetter}
            onChange={(e) => setLetter(e.target.value)}
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm">
            <option value="any">Any letter</option>
            {letters.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="count">How many</Label>
          <Input id="count" type="number" min={1} max={MAX} value={count}
            onChange={(e) => setCount(parseInt(e.target.value, 10) || 1)} />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
        <input type="checkbox" checked={quiz} onChange={(e) => setQuiz(e.target.checked)} />
        Quiz mode: show the flag, hide the name and capital until you tap
      </label>

      <p className="text-sm text-muted-foreground">{matches} {matches === 1 ? 'country matches' : 'countries match'} your filters.</p>

      <Button onClick={generate} className="w-full">
        <Globe className="mr-2 h-4 w-4" /> Generate Countries
      </Button>

      {results.length > 0 && (
        <div className="mt-1">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-medium">{results.length} countr{results.length > 1 ? 'ies' : 'y'}</p>
            <Button variant="outline" size="sm" onClick={() => copy(results.map((c) => c.name).join(', '))}>
              {copied ? <CopyCheck className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
              Copy
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {results.map((c, i) => {
              const hidden = quiz && !revealed.has(i);
              return (
                <div key={i} className="flex items-center gap-3 p-3 border rounded bg-card text-card-foreground">
                  <span className="text-4xl leading-none" role="img" aria-label={hidden ? 'Flag' : `Flag of ${c.name}`}>{c.flag}</span>
                  {hidden ? (
                    <Button variant="outline" size="sm" onClick={() => reveal(i)}>Reveal</Button>
                  ) : (
                    <div className="flex flex-col">
                      <span className="font-bold">{c.name}</span>
                      <span className="text-sm text-muted-foreground">Capital: {c.capital}</span>
                      <span className="text-sm text-muted-foreground">{c.region}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
