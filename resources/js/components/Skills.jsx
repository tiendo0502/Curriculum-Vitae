import Section from './Section';

const SKILLS = [
    { title: 'backend', desc: 'backendDesc', tags: ['PHP', 'Laravel', 'Core PHP', 'C#', 'ASP.NET Core', 'RESTful API'] },
    { title: 'frontend', desc: 'frontendDesc', tags: ['Vue.js', 'ReactJS'] },
    { title: 'database', desc: 'databaseDesc', tags: ['SQL', 'Query Optimization'] },
    { title: 'devops', desc: 'devopsDesc', tags: ['Git', 'Docker', 'Docker Compose', 'CodeRabbit'] },
    { title: 'quality', desc: 'qualityDesc', tags: ['Test Case', 'Unit Test', 'API Testing', 'JMeter'] },
    { title: 'ai', desc: 'aiDesc', tags: ['Claude Code', 'Prompt Engineering', 'AI Code Review', 'Workflow Automation'] },
];

export default function Skills({ t }) {
    return (
        <Section id="skills" title={t('skillsTitle')}>
            <dl className="skill-list">
                {SKILLS.map((skill) => (
                    <div className="skill-row" key={skill.title}>
                        <dt>{t(skill.title)}</dt>
                        <dd>
                            <p>{t(skill.desc)}</p>
                            <ul className="tag-list">
                                {skill.tags.map((tag) => (
                                    <li key={tag}>{tag}</li>
                                ))}
                            </ul>
                        </dd>
                    </div>
                ))}
            </dl>
        </Section>
    );
}
