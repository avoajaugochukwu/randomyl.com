import { tools, Tool } from '@/app/config/tools';
import Link from 'next/link';

const footerLinks = {
  tools: [
    { href: '/tools', label: 'All generators' },
    ...tools
      .filter((tool: Tool) => !tool.comingSoon)
      .map((tool) => ({
        href: `/tools/${tool.route}`,
        label: tool.label.replace(/ Generator$/, '').replace(/^Random /, ''),
      })),
  ],
  company: [
    { href: '/blog', label: 'Guides' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ],
  legal: [
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms-of-service', label: 'Terms of Service' },
    { href: '/privacy-policy#us-states', label: 'Do Not Sell or Share My Personal Information' },
  ],
} as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <div className="nm">Randomyl</div>
            <p>
              Free random generators for game nights, classrooms, word games
              and test data. No accounts, nothing to install.
            </p>
          </div>

          <div className="foot-col">
            <h4>Generators</h4>
            <ul>
              {footerLinks.tools.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="foot-col">
            <h4>Randomyl</h4>
            <ul>
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="foot-col">
            <h4>Legal</h4>
            <ul>
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <span>
            © {currentYear} RANDOMYL <span className="accent-dot">●</span> ALL
            RIGHTS RESERVED
          </span>
          <span>BUILT FOR GAME NIGHTS, CLASSROOMS &amp; QA</span>
          <span>
            A{' '}
            <a href="https://bottta.com/" target="_blank" rel="noopener">
              bottta
            </a>{' '}
            PROJECT
          </span>
        </div>
      </div>
    </footer>
  );
}
