import styles from "./Marquee.module.css";

const Item = () => (
  <span className={styles.item}>
    Segurança <span className={styles.dot} />
    <span className={styles.glow}>Velocidade</span> <span className={styles.dot} />
    Tecnologia <span className={styles.dot} />
    <span className={styles.glow}>Confiança</span> <span className={styles.dot} />
    Aprovação digital <span className={styles.dot} />
    <span className={styles.glow}>Sem fiador</span> <span className={styles.dot} />
  </span>
);

export default function Marquee() {
  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track}>
        <Item /><Item /><Item />
      </div>
    </div>
  );
}
