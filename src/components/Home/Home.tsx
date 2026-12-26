import { Card } from "../Cards/Card";
import { Navbar } from "../Navbar/Navbar";
import styles from "./style.module.scss";

export const Home: React.FC = () => {
  return (
    <div className={styles.screen}>
      <Navbar />

      <main className={styles.content}>
        <header className={styles.intro}>
          <span className={styles.kicker}>Domingo à mesa</span>
          <h1>O que vamos consultar hoje?</h1>
          <p>Escolha um caminho. As fichas vêm direto da D&amp;D 5e API.</p>
        </header>

        <div className={styles.card_container}>
          <Card
            thumbnail="https://images.ctfassets.net/swt2dsco9mfe/7JMkOcQrCV1ubEnFSRyKGC/ba084c8cec4cbfc1c972cd354102285d/bx66w0bwE87WIQT.hero.jpg?q=70&w=1200"
            title="Monstros"
            desc="Pontos de vida, atributos, habilidades e ações de cada criatura."
            tag="Bestiário"
            to="/Monster"
          />

          <Card
            thumbnail="https://images.ctfassets.net/swt2dsco9mfe/24zGpu8o1eFqYuWMJlZ2q2/000b6dcbc4a3c6fdbc9170f3989886ec/324009_1920x1342.jpg?q=70&w=1200"
            title="Itens"
            desc="Armas, armaduras, equipamentos e itens mágicos com preço e peso."
            tag="Arsenal"
            to="/Itens"
          />

          <Card
            thumbnail="https://images.ctfassets.net/swt2dsco9mfe/3L9cJHCimVIMhaAbeoRCU0/60ee5157d2409cdd39e7c3e20c0fb999/dnd_learntoplay_phb_rev.jpg?q=70&w=1200"
            title="Magias"
            desc="Todas as magias da 5ª edição, do truque ao Wish."
            tag="Grimório"
            to="/Magias"
          />
        </div>
      </main>

      <div className={styles.background}></div>
    </div>
  );
};
