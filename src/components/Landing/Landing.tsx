import dndlogo from "../../assets/D&D-logo.svg";
import styles from "./style.module.scss";
import { Link } from "react-router-dom";

export const Landing: React.FC = () => {
  return (
    <div className={styles.screen}>
      <div className={styles.glow} />
      <main className={styles.landing_container}>
        <a href="https://dnd.wizards.com/" target="_blank" rel="noreferrer">
          <img src={dndlogo} className={styles.logo} alt="D&D logo" />
        </a>
        <h1 className={styles.title}>RPG de Domingo</h1>
        <p className={styles.tagline}>
          Monstros e itens de D&amp;D 5e na palma da mão, sem parar a sessão.
        </p>
        <Link className={styles.button_enter} to={"/Home"}>
          Entrar
        </Link>
      </main>
    </div>
  );
};
