import { Phone, Mail } from "lucide-react";
import logoBranco from "../assets/logo-branco.png";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer id="contato" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <img src={logoBranco} alt="ONE Fiança Locatícia" />
          <p>Garantia locatícia digital. Segurança em cada passo da sua jornada.</p>
        </div>

        <div className={styles.col}>
          <span className={styles.colTitle}>Contato</span>
          <ul>
            <li><Phone size={15} className={styles.colIcon} /> SP 11 91707 0012</li>
            <li><Phone size={15} className={styles.colIcon} /> SC 47 4799 483915</li>
            <li><Mail size={15} className={styles.colIcon} /> contato@onefianca.com.br</li>
          </ul>
        </div>

        <div className={styles.col}>
          <span className={styles.colTitle}>Produto</span>
          <ul>
            <li><a href="#produto">O que é seguro fiança</a></li>
            <li><a href="#como-funciona">Como funciona</a></li>
            <li><a href="#coberturas">Coberturas</a></li>
            <li><a href="#parceiros">Para imobiliárias</a></li>
          </ul>
        </div>

        <div className={styles.col}>
          <span className={styles.colTitle}>Institucional</span>
          <ul>
            <li><a href="#">Área do segurado</a></li>
            <li><a href="#">SAC e ouvidoria</a></li>
            <li><a href="#">Política de privacidade</a></li>
            <li><a href="#">Termos de uso</a></li>
          </ul>
        </div>
      </div>

      <div className={styles.legal}>
        <span>© ONE Security · Fiança Locatícia. Todos os direitos reservados.</span>
        <span>CNPJ — SUSEP nº 00000000</span>
      </div>
    </footer>
  );
}
