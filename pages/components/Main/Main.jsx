import React from "react";
import styles from "./styles.module.css";
import Chrachter from "../Cards/Charachters/Charachter";
import Missions from "../Cards/Missions/Missions";

const Main = ({ data, setMissions, character, setCharacter }) => {
  const missionDone = (id, reward, expierence) => {
    const updated = data.filter((m) => m.id !== id);
    setMissions(updated);

    setCharacter((p) => ({
      ...p,
      gold: p.gold + reward,
      expierence: p.expierence + expierence,
    }));
  };

  return (
    <main className={styles.main}>
      <Chrachter
        name="My Character"
        gold={character.gold}
        expierence={character.expierence}
        powerLevel={character.power}
        upgradeCost={character.upgradeCost}
        setCharacter={setCharacter}
      />

      {data.slice(0, 5).map((m) => (
        <Missions
          key={m.id}
          title={m.title}
          reward={m.reward}
          expierence={m.expierence}
          id={m.id}
          onComplete={() => missionDone(m.id, m.reward, m.expierence)}
        />
      ))}
    </main>
  );
};

export default Main;
