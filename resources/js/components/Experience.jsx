import Section from './Section';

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
        <Section id="experience" title={t('experienceTitle')}>
            <div className="timeline">
                {jobs.map((job) => (
                    <article className="timeline-item" key={job.id}>
                        <header className="timeline-top">
                            <h3>{t(job.title)}</h3>
                            <span className="timeline-date">{t(job.date)}</span>
                        </header>
                        {job.company && (
                            <p className="company">
                                {t(job.company)}
                                {job.tag && <span> · {t(job.tag)}</span>}
                            </p>
                        )}
                        {job.bullets && (
                            <ul>
                                {job.bullets.map((key) => (
                                    <li key={key}>{t(key)}</li>
                                ))}
                            </ul>
                        )}
                    </article>
                ))}
            </div>
        </Section>
    );
}
