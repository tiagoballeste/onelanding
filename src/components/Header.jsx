import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import logoBranco from "../assets/logo-branco.png";
import styles from "./Header.module.css";

export default function Header({ onCtaClick }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#" className={styles.brand} aria-label="ONE Fiança Locatícia">
          <img src={logoBranco} alt="ONE" />
        </a>
        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`}>
          <a href="#produto" onClick={() => setOpen(false)}>Produto</a>
          <a href="#como-funciona" onClick={() => setOpen(false)}>Como funciona</a>
          <a href="#coberturas" onClick={() => setOpen(false)}>Coberturas</a>
          <a href="#parceiros" onClick={() => setOpen(false)}>Para imobiliárias</a>
          <a href="#contato" onClick={() => setOpen(false)}>Contato</a>
        </nav>
        <div className={styles.cta}>
          <button className={`${styles.btn} ${styles.btnGhost}`} onClick={onCtaClick}>Entrar</button>
          <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={onCtaClick}>
            Solicitar cotação <ArrowRight size={16} />
          </button>
          <button className={styles.burger} aria-label="Menu" onClick={() => setOpen(v => !v)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
