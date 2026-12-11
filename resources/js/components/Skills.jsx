import SectionHeading from './SectionHeading';

const SKILLS = [
    { icon: '⌘', title: 'backend', desc: 'backendDesc', tags: ['PHP', 'REST API', 'Kotlin'] },
    { icon: '▤', title: 'database', desc: 'databaseDesc', tags: ['SQL', 'Database'] },
    { icon: '⌁', title: 'devops', desc: 'devopsDesc', tags: ['Git', 'Docker', 'Code Review'] },
    { icon: '◎', title: 'quality', desc: 'qualityDesc', tags: ['Test Case', 'QA', 'Retest'] },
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
            <p className="edit-note skills-note">{t('editSkills')}</p>
        </section>
    );
}
