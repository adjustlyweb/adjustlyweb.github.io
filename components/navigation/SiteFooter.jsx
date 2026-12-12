import React from 'react';

const CSS = `
.adj-footer { background: var(--navy-900); color: var(--text-on-inverse-muted); }
.adj-footer__inner { max-width: var(--container-wide); margin-inline: auto; padding: var(--space-9) var(--gutter) var(--space-6); }
.adj-footer__top { display: grid; grid-template-columns: 1.6fr repeat(3, 1fr); gap: var(--space-7); }
.adj-footer__brand img { height: 40px; width: auto; display: block; margin-bottom: var(--space-4); }
.adj-footer__tag { color: var(--text-on-inverse-muted); max-width: 34ch; font-size: var(--fs-sm); line-height: 1.6; margin: 0 0 var(--space-5); }
.adj-footer__col h4 { font-family: var(--font-mono); font-size: var(--fs-xs); letter-spacing: var(--ls-eyebrow);
  text-transform: uppercase; color: var(--sky-300); font-weight: 500; margin: 0 0 var(--space-4); }
.adj-footer__col ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: var(--space-3); }
.adj-footer__col a { color: #C7D6E6; text-decoration: none; font-size: var(--fs-sm);
  transition: color var(--dur-fast) var(--ease-out); }
.adj-footer__col a:hover { color: #fff; }
.adj-footer__rule { border: 0; border-top: 1px solid var(--border-on-inverse); margin: var(--space-7) 0 var(--space-5); }
.adj-footer__disc { font-size: var(--fs-xs); line-height: 1.7; color: #8AA3BF; max-width: 90ch; margin: 0 0 var(--space-5); }
.adj-footer__bottom { display: flex; flex-wrap: wrap; gap: var(--space-4); align-items: center; justify-content: space-between; }
.adj-footer__legal { display: flex; gap: var(--space-5); flex-wrap: wrap; }
.adj-footer__legal a { color: #8AA3BF; text-decoration: none; font-size: var(--fs-xs); }
.adj-footer__legal a:hover { color: #fff; }
.adj-footer__copy { font-size: var(--fs-xs); color: #6F88A4; font-family: var(--font-mono); letter-spacing: 0.03em; }
@media (max-width: 820px){ .adj-footer__top { grid-template-columns: 1fr 1fr; } .adj-footer__brand { grid-column: 1 / -1; } }
@media (max-width: 520px){ .adj-footer__top { grid-template-columns: 1fr; } }
`;
if (typeof document !== 'undefined' && !document.getElementById('adj-footer-css')) {
  const s = document.createElement('style'); s.id = 'adj-footer-css'; s.textContent = CSS;
  document.head.appendChild(s);
}

const DEFAULT_COLS = [
  { title: 'Company', links: [['How it works','#'],['Our network','#'],['About us','#'],['Careers','#'],['Contact','#']] },
  { title: 'Services', links: [['Storm & hurricane','#'],['Water & flood','#'],['Fire & smoke','#'],['Roof & structural','#']] },
  { title: 'Learn', links: [['Claim guides','#'],['Before a loss','#'],['Glossary','#'],['FAQ','#']] },
];

/** Navy site footer using the white logo lockup, with the compliance disclaimer (no license badge: Adjustly is not a public adjuster). */
export function SiteFooter({
  logoSrc = 'assets/logo/adjustly-logo-white.png',
  tagline = 'Adjustly connects property owners with licensed public adjusting firms and vetted contractors after property damage. Free for property owners.',
  columns = DEFAULT_COLS,
  disclaimer,
}) {
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  // Compliance text lives in site-common.js (window.ADJUSTLY.COMPLIANCE) — one source of truth.
  const C = (typeof window !== 'undefined' && window.ADJUSTLY && window.ADJUSTLY.COMPLIANCE) || {};
  const year = new Date().getFullYear();
  return (
    <footer className="adj-footer">
      <div className="adj-footer__inner">
        <div className="adj-footer__top">
          <div className="adj-footer__brand">
            <img src={logoSrc} alt="Adjustly — Property Damage Advocacy Group" />
            <p className="adj-footer__tag">{tagline}</p>
          </div>
          {columns.map((c) => (
            <div className="adj-footer__col" key={c.title}>
              <h4>{c.title}</h4>
              <ul>{c.links.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <hr className="adj-footer__rule" />
        <p className="adj-footer__disc">
          {disclaimer || [C.ROLE, C.PAYMENT, C.NO_GUARANTEE].filter(Boolean).join(' ')}
        </p>
        <div className="adj-footer__bottom">
          <div className="adj-footer__legal">
            <a href="#">Privacy policy</a><a href="#">Terms of use</a><a href={C.DISCLOSURES_HREF || 'disclosures.html'}>Disclosures</a><a href="#">Accessibility</a>
          </div>
          <span className="adj-footer__copy">© {year} Adjustly PDAG</span>
        </div>
      </div>
    </footer>
  );
}
