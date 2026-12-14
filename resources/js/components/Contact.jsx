import Section from './Section';
import { EMAIL, PHONE, PHONE_HREF } from './Hero';

export default function Contact({ t }) {
    return (
        <Section id="contact" title={t('navContact')}>
            <p className="contact-desc">{t('contactDesc')}</p>
            <dl className="contact-list">
                <div>
                    <dt>{t('phoneLabel')}</dt>
                    <dd>
                        <a href={PHONE_HREF}>{PHONE}</a>
                    </dd>
                </div>
                <div>
                    <dt>{t('emailLabel')}</dt>
                    <dd>
                        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                    </dd>
                </div>
            </dl>
        </Section>
    );
}
