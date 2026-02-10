import React from "react";
import styles from "./styles.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.text}>© 2026 QuestForge: Rise of Power</p>
        <p className={styles.subtext}>Forged by Audr</p>
      </div>
    </footer>
  );
};

export default Footer;
