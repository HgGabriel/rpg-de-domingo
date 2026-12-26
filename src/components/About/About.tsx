import { Link } from "react-router-dom";
import { Navbar } from "../Navbar/Navbar";
import homeStyles from "../Home/style.module.scss";
import styles from "./style.module.scss";

export const About: React.FC = () => (
  <div className={`${homeStyles.screen} ${styles.screen}`}>
    <Navbar />

    <main className={styles.panel}>
      <h1>Sobre o RPG de Domingo</h1>
      <p>
        O RPG de Domingo nasceu das sessões de RPG de mesa no fim de semana. A ideia é ter
        um lugar rápido para consultar monstros e itens no meio da partida, sem precisar
        folhear o livro.
      </p>

      <h2>O que dá para fazer</h2>
      <ul>
        <li>Buscar monstros pelo nome e abrir a ficha com pontos de vida, atributos e ações.</li>
        <li>Buscar equipamentos e itens mágicos, com preço, peso, dano e descrição.</li>
        <li>Usar no computador ou no celular.</li>
      </ul>

      <h2>Como foi feito</h2>
      <p>
        React com TypeScript, SCSS Modules e Vite. Os dados vêm da{" "}
        <a href="https://www.dnd5eapi.co/" target="_blank" rel="noreferrer">
          D&amp;D 5e API
        </a>
        , que publica o conteúdo aberto (SRD) da 5ª edição. As listas são buscadas uma vez e
        filtradas no navegador enquanto você digita.
      </p>

      <div className={styles.actions}>
        <Link to="/Monster">Ver monstros</Link>
        <Link to="/Itens">Ver itens</Link>
      </div>
    </main>

    <div className={`${homeStyles.background} ${styles.background}`}></div>
  </div>
);
