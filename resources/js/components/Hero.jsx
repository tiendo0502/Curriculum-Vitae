import profilePhoto from '../../images/profile.jpg';

const PROFILE_STACK = ['PHP', 'SQL', 'API', 'DOCKER'];

export default function Hero({ t }) {
    return (
        <section className="hero section-shell" id="home">
            <div className="hero-copy">
                <img className="print-photo" src={profilePhoto} alt="" aria-hidden="true" />
                <div className="eyebrow">
                    <span className="status-dot" />
                    <span>{t('available')}</span>
                </div>
                <p className="hero-kicker">{t('hello')}</p>
                <h1>
                    Đỗ Minh Tiến<span className="accent">.</span>
                </h1>
                <h2>{t('role')}</h2>
                <p className="hero-description">{t('intro')}</p>
                <div className="hero-ctas">
                    <a className="button button-primary" href="#contact">
                        <span>{t('contactMe')}</span>
                        <span>↗</span>
                    </a>
                    <a className="text-link" href="#experience">
                        <span>{t('explore')}</span>
                        <span>↓</span>
                    </a>
                </div>
                <div className="hero-meta">
                    <div>
                        <span className="meta-label">{t('based')}</span>
                        <strong>{t('location')}</strong>
                    </div>
                    <div>
                        <span className="meta-label">{t('focus')}</span>
                        <strong>Full-stack Development</strong>
                    </div>
                </div>
            </div>
            <div className="hero-visual">
                <div className="orbit orbit-a" />
                <div className="orbit orbit-b" />
                <div className="profile-card">
                    <div className="profile-card-top">
                        <span>PROFILE / 01</span>
                        <span className="profile-live">● ONLINE</span>
                    </div>
                    <div className="avatar-placeholder">
                        <img src={profilePhoto} alt="Đỗ Minh Tiến" />
                    </div>
                    <div className="profile-name">Đỗ Minh Tiến</div>
                    <div className="profile-role">FULL-STACK DEVELOPER</div>
                    <div className="profile-divider" />
                    <div className="profile-stack">
                        {PROFILE_STACK.map((item) => (
                            <span key={item}>{item}</span>
                        ))}
                    </div>
                    <div className="profile-footer">
                        <span>DOMINHTIEN.CV</span>
                        <span>2026</span>
                    </div>
                </div>
                <div className="floating-chip chip-code">
                    <span className="chip-icon">{'</>'}</span>
                    <span>Build · Test · Improve</span>
                </div>
                <div className="floating-chip chip-db">
                    <span className="chip-icon">◈</span>
                    <span>Problem solver</span>
                </div>
            </div>
        </section>
    );
}
