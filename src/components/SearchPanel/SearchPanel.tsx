import { Link } from "react-router-dom";
import { ApiReference } from "../../api/dnd";
import styles from "../../styles/browser.module.scss";

interface SearchPanelProps {
  filter: string;
  onFilterChange: (value: string) => void;
  placeholder: string;
  items: ApiReference[];
  loading: boolean;
  error: boolean;
  selected?: string;
  onSelect: (item: ApiReference) => void;
  children?: React.ReactNode;
}

export const SearchPanel: React.FC<SearchPanelProps> = ({
  filter,
  onFilterChange,
  placeholder,
  items,
  loading,
  error,
  selected,
  onSelect,
  children,
}) => (
  <section className={styles.search_section}>
    <search>
      <Link className={styles.back_link} to="/Home">
        ← Início
      </Link>
      <h2>Filtrar:</h2>
      <input
        className={styles.search_section_input}
        type="text"
        placeholder={placeholder}
        onChange={(e) => onFilterChange(e.target.value)}
        value={filter}
      />
      {children}
    </search>

    <menu className={styles.search_section_menu}>
      {loading && <p className={styles.menu_message}>Carregando...</p>}
      {error && (
        <p className={styles.menu_message}>
          Não foi possível carregar a lista. Tente de novo em instantes.
        </p>
      )}
      {!loading && !error && items.length === 0 && (
        <p className={styles.menu_message}>Nada encontrado com esse nome.</p>
      )}
      {items.map((item) => (
        <li
          key={item.index}
          className={item.index === selected ? styles.selected : undefined}
          onClick={() => onSelect(item)}
        >
          {item.name}
        </li>
      ))}
    </menu>
  </section>
);
