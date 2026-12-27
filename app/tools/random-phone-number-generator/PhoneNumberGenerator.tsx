'use client';

import { useState } from 'react';
import { Copy, CopyCheck, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ResultHeader } from '@/components/tools/ResultHeader';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { ANY_PLACE, COUNTRIES, Country, FakeNumber, MAX_NUMBERS, fakeNumbers, placesIn } from './numbers';

type CopyStyle = 'commas' | 'lines';

const SELECT = 'h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm';
const digitsOnly = (number: string) => number.replace(/[^+\d]/g, '');

export default function PhoneNumberGenerator() {
  const [country, setCountry] = useState<Country>(COUNTRIES[0]);
  const [place, setPlace] = useState(ANY_PLACE);
  const [countText, setCountText] = useState('5');
  const [results, setResults] = useState<FakeNumber[]>([]);
  const [copied, setCopied] = useState<CopyStyle | null>(null);

  const copy = (style: CopyStyle) => {
    const text = results.map((r) => digitsOnly(r.number)).join(style === 'commas' ? ', ' : '\n');
    navigator.clipboard.writeText(text).then(() => {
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
          <Label htmlFor="country">Country</Label>
          <select id="country" value={country} className={SELECT}
            onChange={(e) => { setCountry(e.target.value as Country); setPlace(ANY_PLACE); }}>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="place">Area or type</Label>
          <select id="place" value={place} className={SELECT} onChange={(e) => setPlace(e.target.value)}>
            <option value={ANY_PLACE}>Any</option>
            {placesIn(country).map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="count">How many</Label>
          <Input id="count" type="number" min={1} max={MAX_NUMBERS} value={countText}
            onChange={(e) => setCountText(e.target.value)} />
        </div>
      </div>

      <Button onClick={() => setResults(fakeNumbers(country, place, parseInt(countText, 10) || 1))} className="w-full">
        <Phone className="mr-2 h-4 w-4" /> Generate Numbers
      </Button>

      {results.length > 0 && (
        <div className="mt-1">
          <ResultHeader label={`${results.length} fake ${results.length === 1 ? 'number' : 'numbers'}`}>
            <Button variant="outline" size="sm" onClick={() => copy('commas')}>{copyIcon('commas')} Copy with Commas</Button>
            <Button variant="outline" size="sm" onClick={() => copy('lines')}>{copyIcon('lines')} Copy Only Numbers</Button>
          </ResultHeader>
          {results.map((r) => (
            <div key={r.number} className="p-3 border rounded mb-2 bg-card text-card-foreground">
              <p className="font-semibold">{r.number}</p>
              <p className="text-sm text-muted-foreground">{r.place}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
