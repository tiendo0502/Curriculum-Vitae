import SectionHeading from './SectionHeading';

const SKILLS = [
    { icon: '⌘', title: 'backend', desc: 'backendDesc', tags: ['PHP', 'Laravel', 'Core PHP', 'C#', 'ASP.NET Core'] },
    { icon: '⇄', title: 'api', desc: 'apiDesc', tags: ['RESTful API', 'API Integration', 'API Testing'] },
    { icon: '◧', title: 'frontend', desc: 'frontendDesc', tags: ['Vue.js', 'ReactJS'] },
    { icon: '▤', title: 'database', desc: 'databaseDesc', tags: ['SQL', 'Query Optimization'] },
    { icon: '⌁', title: 'devops', desc: 'devopsDesc', tags: ['Git', 'Docker', 'Docker Compose', 'CodeRabbit'] },
    { icon: '◎', title: 'quality', desc: 'qualityDesc', tags: ['Test Case', 'Unit Test', 'Retest', 'JMeter'] },
];

export default function Skills({ t }) {
    return (
        <section className="section-shell section-block" id="skills">
            <SectionHeading index="03 / SKILLS" title={t('skillsTitle')} />
            <div className="skills-grid">
                {SKILLS.map((skill) => (
                    <article className="skill-card" key={skill.title}>
                        <div className="skill-icon">{skill.icon}</div>
                        <h3>{t(skill.title)}</h3>
                        <p>{t(skill.desc)}</p>
                        <div className="skill-tags">
                            {skill.tags.map((tag) => (
                                <span key={tag}>{tag}</span>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
