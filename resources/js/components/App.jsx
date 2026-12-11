import { useEffect, useState } from 'react';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Experience from './Experience';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';
import Footer from './Footer';

export default function App({ initialLocale, translations }) {
    const [locale, setLocale] = useState(initialLocale);

    useEffect(() => {
        document.documentElement.lang = locale;
    }, [locale]);

    const t = (key) => translations[locale]?.[key] ?? key;
    const toggleLocale = () => setLocale((current) => (current === 'vi' ? 'en' : 'vi'));

    return (
        <>
            <div className="ambient-layer" aria-hidden="true">
                <div className="ambient ambient-one" />
                <div className="ambient ambient-two" />
            </div>
            <Header t={t} locale={locale} onToggleLocale={toggleLocale} />
            <main>
                <Hero t={t} />
                <About t={t} />
                <Experience t={t} />
                <Skills t={t} />
                <Projects t={t} />
                <Contact t={t} />
            </main>
            <Footer t={t} />
        </>
    );
}
