const LINKS = [
    { labelKey: 'contactPhone', href: 'tel:+84779121123', text: '0779 121 123' },
    { labelKey: 'contactEmail', href: 'mailto:tien05022001@gmail.com', text: 'tien05022001@gmail.com' },
];

export default function Contact({ t }) {
    return (
        <section className="section-shell contact-section" id="contact">
            <div className="contact-panel">
                <span className="section-index">01 / CONTACT</span>
                <h2>{t('contactTitle')}</h2>
                <p>{t('contactDesc')}</p>
                <div className="contact-links">
                    {LINKS.map((link) => (
                        <a key={link.labelKey} href={link.href} {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                            <span>{t(link.labelKey)}</span>
                            <strong>{link.text} ↗</strong>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
