import styles from "./BrochureSection.module.css";

export default function BrochureSection({ id, eyebrow, index, lines, body, alt }) {
  return (
    <section id={id} className={`${styles.brochure} ${alt ? styles.alt : ""}`}>
      <div className={styles.inner}>
        <div className={`${styles.q} reveal`}>
          {index && <span className={styles.index}>{index}</span>}
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
          <h2 className={styles.question}>
            {lines.map((l, i) => {
              const glow = l.startsWith("*");
              const text = glow ? l.slice(1) : l;
              return (
                <span key={i} className={glow ? styles.glow : ""}>
                  {text}{i < lines.length - 1 ? <br /> : null}
                </span>
              );
            })}
          </h2>
        </div>
        <div className={`${styles.body} reveal`} data-delay="2">
          {body.map((p, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
          ))}
        </div>
      </div>
    </section>
  );
}
