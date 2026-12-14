import profilePhoto from '../../images/profile.jpg';

export const EMAIL = 'tien05022001@gmail.com';
export const PHONE = '0779 121 123';
export const PHONE_HREF = 'tel:+84779121123';

export default function Hero({ t }) {
    return (
        <section className="hero section-shell" id="home">
            <div className="hero-copy">
                <img className="print-photo" src={profilePhoto} alt="" aria-hidden="true" />
                <h1>Đỗ Minh Tiến</h1>
                <p className="hero-role">{t('role')}</p>
                <p className="hero-description">{t('intro')}</p>
                <ul className="hero-contact">
                    <li>{t('location')}</li>
                    <li>
                        <a href={PHONE_HREF}>{PHONE}</a>
                    </li>
                    <li>
                        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                    </li>
                </ul>
                <div className="hero-ctas">
                    <a className="button button-primary" href="#contact">
                        {t('contactMe')}
                    </a>
                    <a className="button button-outline" href="#experience">
                        {t('explore')}
                    </a>
                </div>
            </div>
            <img className="hero-photo" src={profilePhoto} alt="Đỗ Minh Tiến" />
        </section>
    );
}
