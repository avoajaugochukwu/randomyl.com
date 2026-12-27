'use client';

import { useState } from 'react';
import { BookOpen, Copy, CopyCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ResultHeader } from '@/components/tools/ResultHeader';
import { toast } from 'sonner';
import { ANY, MAX_VERSES, TRANSLATIONS, Translation, Verse, pickVerses, reference, sectionsWith, themes } from './verses';

const FIRST_THEMES = 5;
const SELECT = 'h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm';
const counts = Array.from({ length: MAX_VERSES }, (_, i) => i + 1);

export default function BibleVerseGenerator() {
  const [theme, setTheme] = useState(ANY);
  const [section, setSection] = useState(ANY);
  const [translation, setTranslation] = useState<Translation>('kjv');
  const [count, setCount] = useState(3);
  const [showAllThemes, setShowAllThemes] = useState(false);
  const [results, setResults] = useState<Verse[]>([]);
  const [copied, setCopied] = useState<string | null>(null);

  const sections = sectionsWith(theme);
  const activeSection = sections.includes(section) ? section : ANY;

  const pickTheme = (next: string) => {
    setTheme(next);
    setResults(pickVerses(next, sectionsWith(next).includes(section) ? section : ANY, count));
  };

  const copy = (verse: Verse) => {
    const name = reference(verse);
    navigator.clipboard.writeText(`${verse[translation]} - ${name} (${TRANSLATIONS[translation]})`).then(() => {
      setCopied(name);
      setTimeout(() => setCopied(null), 2000);
      toast.success('Copied to clipboard!');
    }).catch(() => toast.error('Failed to copy.'));
  };

  const chip = (active: boolean) =>
    `px-4 py-2 rounded-full transition-colors text-sm ${active ? 'bg-primary text-primary-foreground' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`;

  return (
    <div className="panel flex flex-col gap-5 max-w-2xl mx-auto w-full p-6 md:p-8">
      <div className="flex flex-col gap-1.5">
        <Label>Theme</Label>
        <div className="flex flex-wrap gap-2 items-center">
          <button className={chip(theme === ANY)} aria-pressed={theme === ANY} onClick={() => pickTheme(ANY)}>Any theme</button>
          {(showAllThemes ? themes : themes.slice(0, FIRST_THEMES)).map((t) => (
            <button key={t} className={chip(theme === t)} aria-pressed={theme === t} onClick={() => pickTheme(t)}>{t}</button>
          ))}
          {!showAllThemes && <button className={chip(false)} onClick={() => setShowAllThemes(true)}>More</button>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="section">From</Label>
          <select id="section" className={SELECT} value={activeSection} onChange={(e) => setSection(e.target.value)}>
            <option value={ANY}>The whole Bible</option>
            {sections.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="translation">Translation</Label>
          <select id="translation" className={SELECT} value={translation} onChange={(e) => setTranslation(e.target.value as Translation)}>
            {Object.entries(TRANSLATIONS).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="count">How many</Label>
          <select id="count" className={SELECT} value={count} onChange={(e) => setCount(Number(e.target.value))}>
            {counts.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      </div>

      <Button onClick={() => setResults(pickVerses(theme, activeSection, count))} className="w-full">
        <BookOpen className="mr-2 h-4 w-4" /> Generate Verses
      </Button>

      {results.length > 0 && (
        <div className="mt-1">
          <ResultHeader label={`${results.length} ${results.length === 1 ? 'verse' : 'verses'}`}>{null}</ResultHeader>
          {results.map((verse) => {
            const name = reference(verse);
            return (
              <div key={name} className="p-4 border rounded-md mb-3 bg-card text-card-foreground">
                <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                  <Badge variant="secondary" className="px-2 py-1">{TRANSLATIONS[translation]}</Badge>
                  <Button variant="ghost" size="sm" onClick={() => copy(verse)}>
                    {copied === name ? <CopyCheck className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                    {copied === name ? 'Copied!' : 'Copy Verse'}
                  </Button>
                </div>
                <p className="text-lg italic mb-2">{verse[translation]}</p>
                <p className="text-sm font-medium text-muted-foreground text-right">{name}</p>
                <p className="mt-2 text-sm text-muted-foreground">Theme: {verse.themes.join(', ')}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
