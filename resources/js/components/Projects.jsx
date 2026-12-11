import SectionHeading from './SectionHeading';

const PROJECTS = [
    { symbol: '⌘', title: 'projectOne', desc: 'projectOneDesc', stack: 'Laravel · React', featured: true },
    { symbol: '◈', title: 'projectTwo', desc: 'projectTwoDesc', stack: 'YOUR PROJECT' },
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
            <p className="edit-note">{t('editProjects')}</p>
        </section>
    );
}
