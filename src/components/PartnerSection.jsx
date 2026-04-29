import { useState } from "react";
import { Building2, User, Check, ArrowRight } from "lucide-react";
import styles from "./PartnerSection.module.css";

export default function PartnerSection() {
  const [seg, setSeg] = useState("imobiliaria");
  const [submitted, setSubmitted] = useState(false);

  const isImob = seg === "imobiliaria";

  return (
    <section id="parceiros" className={styles.partner}>
      <div className={styles.inner}>
        <div className={`${styles.copy} reveal`}>
          <span className={styles.eyebrow}>Para parceiros</span>
          <h2 className={styles.title}>
            Cresça com a ONE.<br />
            <span className={styles.glow}>Garanta mais contratos.</span>
          </h2>
          <p className={styles.lead}>
            Plataforma digital integrada para imobiliárias e corretores autônomos.
            Análise instantânea, comissão recorrente e API de integração.
          </p>
          <ul className={styles.list}>
            {[
              "Análise de crédito em minutos",
              "Comissão recorrente sobre renovações",
              "Painel com pipeline de contratos",
              "Suporte dedicado e treinamento",
            ].map((item, i) => (
              <li key={i}><Check size={16} className={styles.listIcon} /> {item}</li>
            ))}
          </ul>
        </div>

        <form
          className={`${styles.form} reveal`}
          data-delay="2"
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
        >
          <div className={styles.segment} role="tablist">
            {[
              { key: "imobiliaria", label: "Imobiliária", sub: "CNPJ · equipe de corretores", Icon: Building2 },
              { key: "corretor", label: "Corretor autônomo", sub: "CRECI ativo · CPF", Icon: User },
            ].map(({ key, label, sub, Icon }) => (
              <button
                key={key}
                type="button"
                className={`${styles.segOpt} ${seg === key ? styles.segActive : ""}`}
                onClick={() => setSeg(key)}
              >
                <span className={styles.segTitle}><Icon size={16} /> {label}</span>
                <span className={styles.segSub}>{sub}</span>
              </button>
            ))}
          </div>

          <div className={styles.grid}>
            <label className={`${styles.field} ${styles.fieldFull}`}>
              <span>{isImob ? "Razão social" : "Nome completo"}</span>
              <input placeholder={isImob ? "Imobiliária Aurora Ltda" : "Maria de Souza"} />
            </label>
            <label className={styles.field}>
              <span>{isImob ? "CNPJ" : "CPF"}</span>
              <input placeholder={isImob ? "00.000.000/0000-00" : "000.000.000-00"} />
            </label>
            <label className={styles.field}>
              <span>{isImob ? "Cidade · UF" : "CRECI"}</span>
              <input placeholder={isImob ? "São Paulo · SP" : "12345-F"} />
            </label>
            <label className={`${styles.field} ${styles.fieldFull}`}>
              <span>E-mail corporativo</span>
              <input type="email" placeholder="contato@imobiliaria.com.br" />
            </label>
            <label className={`${styles.field} ${styles.fieldFull}`}>
              <span>Telefone</span>
              <input placeholder="(11) 90000 0000" />
            </label>
          </div>

          <button type="submit" className={styles.submit}>
            {submitted ? "Recebido — retornaremos em 24h" : "Quero ser parceiro ONE"}
            {submitted ? <Check size={18} /> : <ArrowRight size={18} />}
          </button>
          <p className={styles.legal}>
            Ao enviar você concorda com os Termos e a Política de Privacidade.
            Análise sujeita à aprovação da ONE Security* Fiança Locatícia.
          </p>
        </form>
      </div>
    </section>
  );
}
