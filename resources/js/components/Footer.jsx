export default function Footer({ t }) {
    return (
        <footer className="footer section-shell">
            <span>{t('copyright')}</span>
            <a href="#home" className="back-top">
                {t('backTop')}
            </a>
        </footer>
    );
}
