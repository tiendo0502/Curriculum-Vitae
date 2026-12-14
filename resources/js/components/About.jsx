import Section from './Section';

export default function About({ t }) {
    return (
        <Section id="about" title={t('aboutTitle')}>
            <div className="prose">
                <p>{t('aboutLead')}</p>
                <p>{t('aboutBody')}</p>
            </div>
        </Section>
    );
}
