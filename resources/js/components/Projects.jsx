import Section from './Section';

const PROJECTS = [
    { title: 'datingApp', desc: 'datingAppDesc', stack: 'PHP · Laravel · REST API' },
    { title: 'securitySystem', desc: 'securitySystemDesc', stack: 'Web · API' },
    { title: 'projectOne', desc: 'projectOneDesc', stack: 'Laravel · React' },
];

export default function Projects({ t }) {
    return (
        <Section id="projects" title={t('projectsTitle')}>
            <div className="project-list">
                {PROJECTS.map((project) => (
                    <article className="project-item" key={project.title}>
                        <header className="project-top">
                            <h3>{t(project.title)}</h3>
                            <span className="project-stack">{project.stack}</span>
                        </header>
                        <p>{t(project.desc)}</p>
                    </article>
                ))}
            </div>
        </Section>
    );
}
