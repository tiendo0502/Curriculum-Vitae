export default function Brand({ t, ...props }) {
    return (
        <a className="brand" href="#home" {...props}>
            {t('fullName')}
        </a>
    );
}
