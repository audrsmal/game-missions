import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.overlay}>
        <h1 className={styles.title}>⚔️ QuestForge: Rise of Power</h1>
        <p className={styles.subtitle}>
          Build strength. Complete missions. Become unstoppable.
        </p>
      </div>
    </header>
  );
};

export default Header;
