import SectionHeading from './SectionHeading';

const PROJECTS = [
    { symbol: '♡', title: 'datingApp', desc: 'datingAppDesc', stack: 'PHP · Laravel · REST API', featured: true },
    { symbol: '⛨', title: 'securitySystem', desc: 'securitySystemDesc', stack: 'WEB · API' },
    { symbol: '⌘', title: 'projectOne', desc: 'projectOneDesc', stack: 'Laravel · React' },
];

export default function Projects({ t }) {
    return (
        <section className="section-shell section-block" id="projects">
            <SectionHeading index="04 / PROJECTS" title={t('projectsTitle')} />
            <div className="project-grid">
                {PROJECTS.map((project, i) => (
                    <article className={project.featured ? 'project-card project-featured' : 'project-card'} key={project.title}>
                        <div className="project-number">PROJECT / {String(i + 1).padStart(2, '0')}</div>
                        <div className="project-symbol">{project.symbol}</div>
                        <h3>{t(project.title)}</h3>
                        <p>{t(project.desc)}</p>
                        <div className="project-bottom">
                            <span>{project.stack}</span>
                            <span>↗</span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
