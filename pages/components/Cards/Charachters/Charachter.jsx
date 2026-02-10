import React, { useState, useEffect } from "react";
import styles from "./styles.module.css";

const Chrachter = ({
  name,
  gold,
  expierence,
  powerLevel,
  upgradeCost,
  setCharacter,
}) => {
  const [message, setMessage] = useState("");

  const handleUpgrade = () => {
    if (gold < upgradeCost) {
      setMessage("Not enough gold to upgrade power!");
      return;
    }

    setCharacter((prev) => ({
      ...prev,
      gold: prev.gold - upgradeCost,
      power: prev.power + 1,
      upgradeCost: prev.upgradeCost * 2,
    }));

    setMessage("");
  };

  useEffect(() => {
    if (gold >= upgradeCost && message) {
      setMessage("");
    }
  }, [gold, upgradeCost, message]);

  return (
    <div className={styles.main}>
      <div className={styles.chrachter}>
        <h2 className={styles.title}>{name}</h2>

        <div className={styles.stats}>
          <p>
            <strong>Gold:</strong> {gold}
          </p>
          <p>
            <strong>Experience:</strong> {expierence}
          </p>
          <p>
            <strong>Power Level:</strong> {powerLevel}
          </p>
        </div>

        <button className={styles.upgradeBtn} onClick={handleUpgrade}>
          Upgrade Power (+1) — Cost: {upgradeCost} gold
        </button>

        {message && <p className={styles.message}>{message}</p>}
      </div>
    </div>
  );
};

export default Chrachter;
