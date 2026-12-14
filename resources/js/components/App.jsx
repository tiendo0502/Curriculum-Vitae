import { useEffect, useState } from 'react';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Experience from './Experience';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';
import Footer from './Footer';

const THEME_COLORS = { light: '#ffffff', dark: '#0f1115' };

export default function App({ initialLocale, translations }) {
    const [locale, setLocale] = useState(initialLocale);
    // The inline script in app.blade.php has already picked the theme before first paint.
    const [theme, setTheme] = useState(() => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'));

    useEffect(() => {
        document.documentElement.lang = locale;
    }, [locale]);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
    }, [theme]);

    const toggleTheme = () => {
        const next = theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        try {
            localStorage.setItem('cv-theme', next);
        } catch {
            // Storage can be unavailable (private mode); the choice then lasts for this visit only.
        }
    };

    const t = (key) => translations[locale]?.[key] ?? key;
    const toggleLocale = () => setLocale((current) => (current === 'vi' ? 'en' : 'vi'));

    return (
        <>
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
