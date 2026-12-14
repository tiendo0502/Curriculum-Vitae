import { useEffect, useState } from 'react';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Experience from './Experience';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';
import Footer from './Footer';

const THEME_COLORS = { dark: '#0b1020', light: '#f5f7fc' };

export default function App({ initialLocale, translations }) {
    const [locale, setLocale] = useState(initialLocale);
    // The inline script in app.blade.php has already picked the theme before first paint.
    const [theme, setTheme] = useState(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'));

    useEffect(() => {
        document.documentElement.lang = locale;
    }, [locale]);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((current) => {
            const next = current === 'dark' ? 'light' : 'dark';
            try {
                localStorage.setItem('cv-theme', next);
            } catch {
                // Storage can be unavailable (private mode); the choice then lasts for this visit only.
            }
            return next;
        });
    };

    const t = (key) => translations[locale]?.[key] ?? key;
    const toggleLocale = () => setLocale((current) => (current === 'vi' ? 'en' : 'vi'));

    return (
        <>
            <div className="ambient-layer" aria-hidden="true">
                <div className="ambient ambient-one" />
                <div className="ambient ambient-two" />
            </div>
            <Header t={t} locale={locale} onToggleLocale={toggleLocale} theme={theme} onToggleTheme={toggleTheme} />
            <main>
                <Hero t={t} />
                <Contact t={t} />
                <About t={t} />
                <Experience t={t} />
                <Skills t={t} />
                <Projects t={t} />
            </main>
            <Footer t={t} />
        </>
    );
}
