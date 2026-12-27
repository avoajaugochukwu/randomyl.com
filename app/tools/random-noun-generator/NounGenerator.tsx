'use client';

import { useState } from 'react';
import { Copy, CopyCheck, Shuffle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ResultHeader } from '@/components/tools/ResultHeader';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { ANY, MAX_NOUNS, NOUN_THEMES, Noun, TYPES, pickNouns } from './nouns';

type CopyStyle = 'commas' | 'lines';

const SELECT = 'h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm';

export default function NounGenerator() {
  const [type, setType] = useState(ANY);
  const [theme, setTheme] = useState(ANY);
  const [countText, setCountText] = useState('5');
  const [results, setResults] = useState<Noun[]>([]);
  const [copied, setCopied] = useState<CopyStyle | null>(null);

  const copy = (style: CopyStyle) => {
    navigator.clipboard.writeText(results.map((n) => n.word).join(style === 'commas' ? ', ' : '\n')).then(() => {
      setCopied(style);
      setTimeout(() => setCopied(null), 2000);
      toast.success('Copied to clipboard!');
    }).catch(() => toast.error('Failed to copy.'));
  };

  const copyIcon = (style: CopyStyle) =>
    copied === style ? <CopyCheck className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />;

  return (
    <div className="panel flex flex-col gap-5 max-w-2xl mx-auto w-full p-6 md:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="type">Type of noun</Label>
          <select id="type" value={type} className={SELECT} onChange={(e) => setType(e.target.value)}>
            <option value={ANY}>Any type</option>
            {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="theme">Theme</Label>
          <select id="theme" value={theme} className={SELECT} onChange={(e) => setTheme(e.target.value)}>
            <option value={ANY}>Any theme</option>
            {NOUN_THEMES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="count">How many</Label>
          <Input id="count" type="number" min={1} max={MAX_NOUNS} value={countText}
            onChange={(e) => setCountText(e.target.value)} />
        </div>
      </div>

      <Button onClick={() => setResults(pickNouns(type, theme, parseInt(countText, 10) || 1))} className="w-full">
        <Shuffle className="mr-2 h-4 w-4" /> Generate Nouns
      </Button>

      {results.length > 0 && (
        <div className="mt-1">
          <ResultHeader label={`${results.length} ${results.length === 1 ? 'noun' : 'nouns'}`}>
            <Button variant="outline" size="sm" onClick={() => copy('commas')}>{copyIcon('commas')} Copy with Commas</Button>
            <Button variant="outline" size="sm" onClick={() => copy('lines')}>{copyIcon('lines')} Copy Line by Line</Button>
          </ResultHeader>
          {results.map((n) => (
            <div key={n.word} className="p-3 border rounded mb-2 bg-card text-card-foreground">
              <p className="font-semibold">{n.word}</p>
              <p className="text-sm text-muted-foreground">{n.type} noun: {n.definition}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
