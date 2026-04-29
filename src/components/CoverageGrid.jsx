import { Home, Building2, ReceiptText, HandCoins } from "lucide-react";
import styles from "./CoverageGrid.module.css";

const items = [
  {
    icon: Home,
    title: "Aluguel",
    body: "Pagamento integral do aluguel mensal ao locador em caso de inadimplência.",
  },
  {
    icon: Building2,
    title: "Condomínio",
    body: "Cobertura adicional opcional para taxas de condomínio em atraso.",
  },
  {
    icon: ReceiptText,
    title: "IPTU",
    body: "Inclua o IPTU no contrato como cobertura adicional contratada.",
  },
  {
    icon: HandCoins,
    title: "Multas e danos",
    body: "Multa por rescisão contratual, danos físicos ao imóvel e pintura.",
  },
];

export default function CoverageGrid() {
  return (
    <section id="coberturas" className={styles.coverage}>
      <div className={styles.inner}>
        <div className="reveal">
          <span className={styles.eyebrow}>Coberturas</span>
          <h2 className={styles.title}>
            Tudo o que sua locação precisa<br />
            <span className={styles.glow}>em um único contrato.</span>
          </h2>
        </div>
        <div className={styles.grid}>
          {items.map(({ icon: Icon, title, body }, i) => (
            <article key={i} className={`${styles.card} reveal`} data-delay={String(i + 1)}>
              <span className={styles.num}>0{i + 1}</span>
              <Icon size={22} className={styles.icon} />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
