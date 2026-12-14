import { useState } from 'react';
import Brand from './Brand';

const NAV_ITEMS = [
    ['#contact', 'navContact'],
    ['#about', 'navAbout'],
    ['#experience', 'navExperience'],
    ['#skills', 'navSkills'],
    ['#projects', 'navProjects'],
];

export default function Header({ t, locale, onToggleLocale, theme, onToggleTheme }) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="topbar">
            <Brand aria-label="Go to top" />
            <nav className={menuOpen ? 'nav open' : 'nav'}>
                {NAV_ITEMS.map(([href, key]) => (
                    <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                        {t(key)}
                    </a>
                ))}
            </nav>
            <div className="actions">
                <button
                    className="theme-toggle"
                    type="button"
                    aria-label={t(theme === 'dark' ? 'themeToLight' : 'themeToDark')}
                    title={t(theme === 'dark' ? 'themeToLight' : 'themeToDark')}
                    onClick={onToggleTheme}
                >
                    <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
                </button>
                <button className="language-toggle" type="button" aria-label="Switch language" onClick={onToggleLocale}>
                    {locale === 'vi' ? 'EN' : 'VI'}
                </button>
                <button className="button button-small button-outline" type="button" onClick={() => window.print()}>
                    <span>{t('download')}</span>
                    <span aria-hidden="true">↗</span>
                </button>
                <button className="menu-toggle" type="button" aria-label="Open menu" onClick={() => setMenuOpen((open) => !open)}>
                    ☰
                </button>
            </div>
        </header>
    );
}
