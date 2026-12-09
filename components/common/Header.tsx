'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import HeaderSearch from '@/components/common/HeaderSearch';
import type { SearchItem } from '@/lib/search';

const links = [
  { href: '/', label: 'Home', match: (p: string) => p === '/' },
  { href: '/tools', label: 'Generators', match: (p: string) => p.startsWith('/tools') },
  { href: '/blog', label: 'Guides', match: (p: string) => p.startsWith('/blog') },
  { href: '/about', label: 'About', match: (p: string) => p === '/about' },
];

export function Header({ searchIndex }: { searchIndex: SearchItem[] }) {
  const pathname = usePathname();

  return (
    <nav className="site-nav">
      <div className="wrap nav-in">
        <Link className="brand" href="/">
          <span className="mk">R</span>
          <span className="nm">Randomyl</span>
        </Link>
        <div className="nav-links">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`lk${link.match(pathname) ? ' active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
          <HeaderSearch index={searchIndex} />
          <Link className="btn btn-accent btn-sm nav-cta" href="/tools/decision-maker">
            Can&apos;t decide? <span className="arr">→</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
