import Header from "./components/Header/Header";
import styles from "../styles/main.module.css";
import Main from "./components/Main/Main";
import Footer from "./components/Footer/Footer";
import { useEffect, useState } from "react";
import axios from "axios";

const Page = () => {
  const [missions, setMissions] = useState([]);

  const [character, setCharacter] = useState({
    gold: 0,
    expierence: 0,
    power: 0,
    upgradeCost: 400,
  });

  const fetchData = async () => {
    const response = await axios.get(
      "https://698af4db6c6f9ebe57bb25e3.mockapi.io/missions/missions",
    );
    console.log(response.data);
    setMissions(response.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <main className={styles.main}>
        <div className={styles.wrapper}>
          <Header />

          <Main
            data={missions}
            character={character}
            setCharacter={setCharacter}
            setMissions={setMissions}
          />

          <Footer />
        </div>
      </main>
    </>
  );
};

export default Page;
