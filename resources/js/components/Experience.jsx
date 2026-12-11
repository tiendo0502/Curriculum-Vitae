import SectionHeading from './SectionHeading';

const bullets = (prefix, count) => Array.from({ length: count }, (_, i) => `${prefix}${i + 1}`);

const jobs = [
    {
        id: 'current',
        date: 'currentPeriod',
        title: 'jobTitle',
        company: 'bravesoftCompany',
        tag: 'fulltime',
        bullets: bullets('jobBullet', 9),
    },
    {
        id: 'military',
        date: 'militaryPeriod',
        title: 'militaryRole',
    },
    {
        id: 'laravel',
        date: 'laravelPeriod',
        title: 'laravelRole',
        company: 'bravesoftCompany',
        tag: 'fulltime',
        bullets: bullets('laravelBullet', 7),
    },
    {
        id: 'intern',
        date: 'previousPeriod',
        title: 'previousRole',
        company: 'bravesoftCompany',
        tag: 'internship',
        bullets: bullets('previousBullet', 6),
    },
];

export default function Experience({ t }) {
    return (
        <section className="section-shell section-block" id="experience">
            <SectionHeading index="02 / EXPERIENCE" title={t('experienceTitle')} />
            <div className="timeline">
                {jobs.map((job) => (
                    <article className="timeline-item" key={job.id}>
                        <div className="timeline-date">{t(job.date)}</div>
                        <div className="timeline-content">
                            <div className="timeline-top">
                                <div>
                                    <h3>{t(job.title)}</h3>
                                    {job.company && <p className="company">{t(job.company)}</p>}
                                </div>
                                {job.tag && <span className="tag">{t(job.tag)}</span>}
                            </div>
                            {job.description && <p>{t(job.description)}</p>}
                            {job.bullets && (
                                <ul>
                                    {job.bullets.map((key) => (
                                        <li key={key}>{t(key)}</li>
                                    ))}
                                </ul>
                            )}
                            {job.note && <p className="edit-note">{t(job.note)}</p>}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
