import { ArrowRight, Play, Zap, Check, FileSignature, ShieldCheck } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero({ onCtaClick }) {
  return (
    <section className={styles.hero}>
      <div className={styles.atmo} aria-hidden="true">
        <div className={styles.glowA} />
        <div className={styles.glowB} />
        <div className={styles.gridLines} />
      </div>
      <div className={styles.inner}>
        <div className={`${styles.copy} reveal`}>
          <span className={styles.eyebrow}>Garantia locatícia · 100% digital</span>
          <h1 className={styles.title}>
            Alugue sem fiador.<br />
            Sem caução.<br />
            <span className={styles.glowWord}>Sem atrito.</span>
          </h1>
          <p className={styles.sub}>
            A ONE substitui o fiador e o cheque caução por uma análise digital
            em minutos. Aprovação ágil para imóveis residenciais, comerciais e industriais.
          </p>
          <div className={styles.chips}>
            <span className={styles.chip}><Zap size={13} /> Análise em minutos</span>
            <span className={styles.chip}><Check size={13} /> Sem fiador</span>
            <span className={styles.chip}><Check size={13} /> Sem caução</span>
          </div>
          <div className={styles.ctaRow}>
            <button className={`${styles.btn} ${styles.btnPrimary} ${styles.btnLg}`} onClick={onCtaClick}>
              Solicitar cotação grátis <ArrowRight size={18} />
            </button>
            <button className={`${styles.btn} ${styles.btnGhost} ${styles.btnLg}`}>
              <Play size={16} /> Como funciona
            </button>
          </div>
          <div className={`${styles.ctaRow} ${styles.metrics}`}>
            <div className={styles.metric}><strong>+12 mil</strong> contratos garantidos</div>
            <div className={styles.metric}><strong>24h</strong> aprovação média</div>
            <div className={styles.metric}><strong>SP · SC · RJ</strong></div>
          </div>
        </div>

        <div className={`${styles.visual} reveal`} data-delay="2">
          <div className={`${styles.panel} ${styles.panelMain}`}>
            <div className={styles.panelHead}>
              <span className={styles.panelTitle}>Análise · #FN-78421</span>
              <span className={styles.panelStatus}>Aprovado</span>
            </div>
            <div className={styles.quote}>
              <span className={styles.quoteLabel}>Aluguel garantido</span>
              <span className={styles.quoteAmount}>
                <span className={styles.quoteSm}>R$</span>2.850<span className={styles.quoteSm}>,00</span>
              </span>
            </div>
            <div className={styles.bar}><span style={{ width: "82%" }} /></div>
            <div>
              <div className={styles.row}><span className={styles.k}>Score de crédito</span><span className={styles.v}>821 · alto</span></div>
              <div className={styles.row}><span className={styles.k}>Cobertura</span><span className={styles.v}>Completa</span></div>
              <div className={styles.row}><span className={styles.k}>Vigência</span><span className={styles.v}>12 meses</span></div>
            </div>
          </div>

          <div className={`${styles.panel} ${styles.panelSide}`}>
            <div className={styles.panelHead}>
              <span className={styles.panelTitle}>
                <FileSignature size={14} style={{ verticalAlign: "middle", marginRight: 6 }} />
                Contrato digital
              </span>
              <span className={styles.panelStatus}>Assinado</span>
            </div>
            <div className={styles.policyRow}>
              <div className={styles.policyIcon}>
                <ShieldCheck size={18} color="#fff" />
              </div>
              <div className={styles.policyInfo}>
                <span className={styles.policyName}>Apólice ativa</span>
                <span className={styles.policyMeta}>Locatário · Maria S.</span>
              </div>
              <div className={styles.policyBadge}>+18% em renovações</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
