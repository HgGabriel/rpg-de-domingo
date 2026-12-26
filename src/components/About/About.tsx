import { Card } from "../Cards/Card";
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
        um lugar rápido para consultar monstros, itens e magias no meio da partida, sem precisar
        folhear o livro.
      </p>

      <h2>O que dá para fazer</h2>
      <ul>
        <li>Buscar monstros pelo nome e abrir a ficha com pontos de vida, atributos e ações.</li>
        <li>Buscar equipamentos e itens mágicos, com preço, peso, dano e descrição.</li>
        <li>Consultar as magias da 5ª edição, com alcance, duração e componentes.</li>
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
        <Card
          size="small"
          thumbnail="https://images.ctfassets.net/swt2dsco9mfe/7JMkOcQrCV1ubEnFSRyKGC/ba084c8cec4cbfc1c972cd354102285d/bx66w0bwE87WIQT.hero.jpg?q=70&w=600"
          title="Ver monstros"
          desc="Abrir a lista"
          to="/Monster"
        />
        <Card
          size="small"
          thumbnail="https://images.ctfassets.net/swt2dsco9mfe/24zGpu8o1eFqYuWMJlZ2q2/000b6dcbc4a3c6fdbc9170f3989886ec/324009_1920x1342.jpg?q=70&w=600"
          title="Ver itens"
          desc="Abrir a lista"
          to="/Itens"
        />
        <Card
          size="small"
          thumbnail="https://images.ctfassets.net/swt2dsco9mfe/3L9cJHCimVIMhaAbeoRCU0/60ee5157d2409cdd39e7c3e20c0fb999/dnd_learntoplay_phb_rev.jpg?q=70&w=600"
          title="Ver magias"
          desc="Abrir a lista"
          to="/Magias"
        />
      </div>
    </main>

    <div className={homeStyles.background}></div>
  </div>
);
