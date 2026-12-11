const LINKS = [
    { label: 'EMAIL', href: 'mailto:your.email@example.com', text: 'your.email@example.com' },
    { label: 'GITHUB', href: 'https://github.com/your-username', text: 'github.com/your-username', external: true },
    { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/your-username/', text: 'linkedin.com/in/your-username', external: true },
];

export default function Contact({ t }) {
    return (
        <section className="section-shell contact-section" id="contact">
            <div className="contact-panel">
                <span className="section-index">05 / CONTACT</span>
                <h2>{t('contactTitle')}</h2>
                <p>{t('contactDesc')}</p>
                <div className="contact-links">
                    {LINKS.map((link) => (
                        <a key={link.label} href={link.href} {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                            <span>{link.label}</span>
                            <strong>{link.text} ↗</strong>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
