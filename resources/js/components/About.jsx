import SectionHeading from './SectionHeading';

const FACTS = ['factOne', 'factTwo', 'factThree'];

export default function About({ t }) {
    return (
        <section className="section-shell section-block" id="about">
            <SectionHeading index="01 / ABOUT" title={t('aboutTitle')} />
            <div className="about-grid">
                <p className="about-lead">{t('aboutLead')}</p>
                <div className="about-detail">
                    <p>{t('aboutBody')}</p>
                    <div className="about-facts">
                        {FACTS.map((key, i) => (
                            <div key={key}>
                                <span>{String(i + 1).padStart(2, '0')}</span>
                                <strong>{t(key)}</strong>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
