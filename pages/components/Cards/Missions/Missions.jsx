import React from "react";
import styles from "./styles.module.css";

const Missions = ({ title, reward, expierence, onComplete }) => {
  return (
    <div className={styles.main}>
      <div className={styles.missions} onClick={onComplete}>
        <p className={styles.task}>
          <strong>Task:</strong> {title}
        </p>
        <p>
          <strong>Reward:</strong> {reward} gold
        </p>
        <p>
          <strong>Experience:</strong> {expierence}
        </p>
      </div>
    </div>
  );
};

export default Missions;
