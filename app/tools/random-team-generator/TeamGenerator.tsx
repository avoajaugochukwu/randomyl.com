'use client';

import { useState } from 'react';
import { Copy, CopyCheck, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import {
  balancedTeams,
  parseNames,
  parsePlayer,
  splitIntoTeams,
  teamCountForSize,
  type Player,
  type Team,
} from './teams';

export interface TeamPreset {
  unitLabel?: 'Team' | 'Group';
  units?: number;
}

type SplitMode = 'count' | 'size';

export default function TeamGenerator({ preset }: { preset?: TeamPreset } = {}) {
  const unit = preset?.unitLabel ?? 'Team';
  const unitLower = unit.toLowerCase();
  const unitPlural = `${unitLower}s`;

  const [names, setNames] = useState('');
  const [mode, setMode] = useState<SplitMode>('count');
  const [units, setUnits] = useState(preset?.units ?? 2);
  const [size, setSize] = useState(3);
  const [balance, setBalance] = useState(false);
  const [results, setResults] = useState<Team[]>([]);
  const [shownBalanced, setShownBalanced] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const generate = () => {
    setError('');
    const parsed = parseNames(names);

    if (parsed.length < 2) {
      setError('Please enter at least 2 names (one per line, or separated by commas).');
      setResults([]);
      return;
    }

    const teamCount = mode === 'size' ? teamCountForSize(parsed.length, size) : units;

    if (balance) {
      const players = parsed.map(parsePlayer);
      const missing = parsed.filter((_, i) => !players[i]);
      if (missing.length) {
        setError(`Add a skill number after each name, like "Sam 3". Missing: ${missing.slice(0, 5).join(', ')}${missing.length > 5 ? '…' : ''}`);
        setResults([]);
        return;
      }
      setResults(balancedTeams(players as Player[], teamCount));
    } else {
      setResults(splitIntoTeams(parsed, teamCount).map((members) => ({ members, total: 0 })));
    }
    setShownBalanced(balance);
  };

  const copy = () => {
    if (!results.length) return;
    const text = results
      .map((t, i) => `${unit} ${i + 1}${shownBalanced ? ` (skill ${t.total})` : ''}: ${t.members.join(', ')}`)
      .join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success('Copied to clipboard!');
    }).catch(() => toast.error('Failed to copy.'));
  };

  return (
    <div className="panel flex flex-col gap-5 max-w-2xl mx-auto w-full p-6 md:p-8">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="names">Enter names (one per line)</Label>
        <Textarea
          id="names"
          rows={8}
          placeholder={balance ? `Alice 5\nBob 3\nCharlie 4\nDana 2` : `Alice\nBob\nCharlie\nDana`}
          value={names}
          onChange={(e) => setNames(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="mode">Split by</Label>
          <select id="mode" value={mode}
            onChange={(e) => setMode(e.target.value as SplitMode)}
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm">
            <option value="count">Number of {unitPlural}</option>
            <option value="size">People per {unitLower}</option>
          </select>
        </div>
        {mode === 'count' ? (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="units">Number of {unitPlural}</Label>
            <Input id="units" type="number" min={2} value={units}
              onChange={(e) => setUnits(parseInt(e.target.value, 10) || 2)} />
          </div>
        ) : (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="size">People per {unitLower}</Label>
            <Input id="size" type="number" min={1} value={size}
              onChange={(e) => setSize(parseInt(e.target.value, 10) || 1)} />
          </div>
        )}
      </div>

      <label className="flex items-start gap-2 text-sm cursor-pointer select-none">
        <input type="checkbox" className="mt-1" checked={balance} onChange={(e) => setBalance(e.target.checked)} />
        <span>
          Balance by skill. Put a number after each name, like <code>Sam 3</code> or <code>Sam: 3</code>.
          Higher means stronger.
        </span>
      </label>

      <Button onClick={generate} className="w-full">
        <Users className="mr-2 h-4 w-4" /> Generate {unitPlural}
      </Button>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {results.length > 0 && (
        <div className="mt-1">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-medium">
              {results.length} {results.length === 1 ? unitLower : unitPlural}
            </p>
            <Button variant="outline" size="sm" onClick={copy}>
              {copied ? <CopyCheck className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {results.map((t, i) => (
              <div key={i} className="p-4 border rounded bg-card text-card-foreground">
                <h3 className="font-semibold mb-2">
                  {unit} {i + 1}
                  {shownBalanced && <span className="ml-2 text-sm font-normal text-muted-foreground">skill {t.total}</span>}
                </h3>
                <ul className="flex flex-col gap-1 text-sm">
                  {t.members.map((member, j) => (
                    <li key={j}>{member}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
