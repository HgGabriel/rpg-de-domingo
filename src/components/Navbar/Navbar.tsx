import styles from "./style.module.scss";
import { Link, NavLink } from "react-router-dom";
import dndlogo from "../../assets/D&D-logo.svg";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? styles.active : undefined;

export const Navbar: React.FC = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.header_navbar}>
        <ul className={styles.nav_list}>
          <li>
            <NavLink to="/Home" className={linkClass}>
              Início
            </NavLink>
          </li>
          <li>
            <NavLink to="/Monster" className={linkClass}>
              Monstros
            </NavLink>
          </li>

          <li className={styles.header_logo}>
            <Link to="/" aria-label="RPG de Domingo">
              <img src={dndlogo} alt="" />
            </Link>
          </li>

          <li>
            <NavLink to="/Itens" className={linkClass}>
              Itens
            </NavLink>
          </li>
          <li>
            <NavLink to="/Sobre" className={linkClass}>
              Sobre
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};
