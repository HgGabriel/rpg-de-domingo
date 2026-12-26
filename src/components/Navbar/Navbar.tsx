import styles from "./style.module.scss";
import { Link } from "react-router-dom";
import dndlogo from "../../assets/D&D-logo.svg";

export const Navbar: React.FC = () => {
  return (
    <header>
      <div className={styles.container}>
        <nav className={styles.header_navbar}>
          <ul className={styles.nav_list}>

            <li>
              <Link to="/Home">Home</Link>
            </li>

            <li>
              <div className={styles.header_logo}>
                <Link to="/">
                  <img src={dndlogo} alt="RPG de Domingo" />
                </Link>
              </div>
            </li>

            <li>
              <Link to="/Sobre">Sobre</Link>
            </li>

          </ul>
        </nav>
      </div>
    </header>
  );
};
