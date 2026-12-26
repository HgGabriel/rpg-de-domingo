import { ApiReference } from "../../api/dnd";
import styles from "../../styles/browser.module.scss";

interface SearchPanelProps {
  title: string;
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
  title,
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
      <h2>{title}</h2>
      {children}
      <label className={styles.search_field}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          placeholder={placeholder}
          aria-label="Filtrar pelo nome"
          onChange={(e) => onFilterChange(e.target.value)}
          value={filter}
        />
      </label>
      {!loading && !error && (
        <span className={styles.count}>
          {items.length} {items.length === 1 ? "resultado" : "resultados"}
        </span>
      )}
    </search>

    <menu className={styles.search_section_menu}>
      {loading &&
        Array.from({ length: 8 }, (_, i) => <li key={i} className={styles.skeleton} />)}
      {error && (
        <p className={styles.menu_message}>
          Não foi possível carregar a lista. Tente de novo em instantes.
        </p>
      )}
      {!loading && !error && items.length === 0 && (
        <p className={styles.menu_message}>Nada encontrado com esse nome.</p>
      )}
      {items.map((item) => (
        <li key={item.index}>
          <button
            type="button"
            className={item.index === selected ? styles.selected : undefined}
            onClick={() => onSelect(item)}
          >
            <span className={styles.initial}>{item.name.charAt(0)}</span>
            {item.name}
          </button>
        </li>
      ))}
    </menu>
  </section>
);
