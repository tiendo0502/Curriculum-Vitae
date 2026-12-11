import Brand from './Brand';

export default function Footer({ t }) {
    return (
        <footer className="footer section-shell">
            <Brand />
            <span>{t('footer')}</span>
            <a href="#home" className="back-top">
                {t('backTop')}
            </a>
        </footer>
    );
}
