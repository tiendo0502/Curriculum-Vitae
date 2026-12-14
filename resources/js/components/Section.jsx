export default function Section({ id, title, children }) {
    return (
        <section className="section-shell section-block" id={id}>
            <h2 className="section-title">{title}</h2>
            <div className="section-body">{children}</div>
        </section>
    );
}
