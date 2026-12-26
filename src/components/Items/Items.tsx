import { useState } from "react";
import { API_URL, ApiReference, Item, getItem } from "../../api/dnd";
import { useFilteredList } from "../../custom-hooks/hooks";
import { SearchPanel } from "../SearchPanel/SearchPanel";
import styles from "../../styles/browser.module.scss";

const sources = [
  { path: "/api/equipment", label: "Equipamentos", placeholder: "Longsword..." },
  { path: "/api/magic-items", label: "Itens mágicos", placeholder: "Bag of Holding..." },
];

export const Items: React.FC = () => {
  const [source, setSource] = useState(sources[0]);
  const [filter, setFilter] = useState("");
  const { list, loading, error } = useFilteredList(source.path, filter);
  const [item, setItem] = useState<Item>();
  const [loadingItem, setLoadingItem] = useState(false);

  async function loadItem(reference: ApiReference) {
    setLoadingItem(true);
    try {
      setItem(await getItem(reference.url));
    } finally {
      setLoadingItem(false);
    }
  }

  const badges = item
    ? [
        { label: "Categoria", value: item.equipment_category?.name },
        { label: "Raridade", value: item.rarity?.name },
        { label: "Preço", value: item.cost && `${item.cost.quantity} ${item.cost.unit}` },
        { label: "Peso", value: item.weight !== undefined ? `${item.weight} lb` : undefined },
        {
          label: "Dano",
          value: item.damage && `${item.damage.damage_dice} ${item.damage.damage_type.name}`,
        },
        {
          label: "Classe de armadura",
          value:
            item.armor_class &&
            `${item.armor_class.base}${item.armor_class.dex_bonus ? " + DES" : ""}${
              item.armor_class.max_bonus ? ` (máx. ${item.armor_class.max_bonus})` : ""
            }`,
        },
      ].filter((badge) => badge.value)
    : [];

  return (
    <div className={`${styles.container} ${styles.items}`}>
      <SearchPanel
        filter={filter}
        onFilterChange={setFilter}
        placeholder={source.placeholder}
        items={list}
        loading={loading}
        error={error}
        selected={item?.index}
        onSelect={loadItem}
      >
        <div className={styles.tabs}>
          {sources.map((option) => (
            <button
              key={option.path}
              type="button"
              className={option.path === source.path ? styles.active : undefined}
              onClick={() => setSource(option)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </SearchPanel>

      <section className={styles.detail_section}>
        {!item && (
          <div className={styles.empty_state}>
            <h2>{loadingItem ? "Abrindo o item..." : "Escolha um item"}</h2>
            <p>Troque entre equipamentos e itens mágicos e busque pelo nome.</p>
          </div>
        )}

        {item && (
          <div className={styles.sheet}>
            <div className={styles.sheet_main}>
              <h1>{item.name}</h1>
              {item.image && <img src={`${API_URL}${item.image}`} alt={item.name} />}
              {item.weapon_category && (
                <h4>
                  Arma: <span className={styles.stats}>{item.weapon_category}</span>
                </h4>
              )}
              {item.armor_category && (
                <h4>
                  Armadura: <span className={styles.stats}>{item.armor_category}</span>
                </h4>
              )}
              {!!item.properties?.length && (
                <h4>
                  Propriedades:{" "}
                  <span className={styles.stats}>
                    {item.properties.map((property) => property.name).join(", ")}
                  </span>
                </h4>
              )}
            </div>

            <div className={styles.sheet_details}>
              {badges.length > 0 && (
                <div className={styles.badges}>
                  {badges.map((badge) => (
                    <div key={badge.label}>
                      <span>{badge.label}</span>
                      <strong>{badge.value}</strong>
                    </div>
                  ))}
                </div>
              )}

              {!!item.desc?.length && (
                <div className={styles.entries}>
                  <h2>Descrição</h2>
                  {item.desc.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
