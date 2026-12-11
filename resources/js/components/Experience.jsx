import SectionHeading from './SectionHeading';

export default function Experience({ t }) {
    return (
        <section className="section-shell section-block" id="experience">
            <SectionHeading index="02 / EXPERIENCE" title={t('experienceTitle')} />
            <div className="timeline">
                <article className="timeline-item">
                    <div className="timeline-date">{t('current')}</div>
                    <div className="timeline-content">
                        <div className="timeline-top">
                            <div>
                                <h3>{t('jobTitle')}</h3>
                                <p className="company">{t('company')}</p>
                            </div>
                            <span className="tag">{t('fulltime')}</span>
                        </div>
                        <p>{t('jobDescription')}</p>
                        <ul>
                            {['jobBullet1', 'jobBullet2', 'jobBullet3'].map((key) => (
                                <li key={key}>{t(key)}</li>
                            ))}
                        </ul>
                        <p className="edit-note">{t('editExperience')}</p>
                    </div>
                </article>
                <article className="timeline-item">
                    <div className="timeline-date">{t('previous')}</div>
                    <div className="timeline-content">
                        <div className="timeline-top">
                            <div>
                                <h3>{t('previousRole')}</h3>
                                <p className="company">{t('previousCompany')}</p>
                            </div>
                        </div>
                        <p>{t('previousDescription')}</p>
                    </div>
                </article>
            </div>
        </section>
    );
}
