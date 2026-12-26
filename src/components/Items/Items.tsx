import { useRef, useState } from "react";
import { API_URL, ApiReference, Item, getItem } from "../../api/dnd";
import { useFilteredList } from "../../custom-hooks/hooks";
import { featuredItems, magicItemImage, magicItemUrl } from "../../data/featured";
import ddLogo from "../../assets/DD-Logo.png";
import { Card } from "../Cards/Card";
import { Navbar } from "../Navbar/Navbar";
import { SearchPanel } from "../SearchPanel/SearchPanel";
import styles from "../../styles/browser.module.scss";

const sources = [
  {
    path: "/api/equipment",
    label: "Equipamentos",
    desc: "Armas, armaduras e ferramentas",
    placeholder: "Longsword...",
    image:
      "https://images.ctfassets.net/swt2dsco9mfe/24zGpu8o1eFqYuWMJlZ2q2/000b6dcbc4a3c6fdbc9170f3989886ec/324009_1920x1342.jpg?q=70&w=600",
    fit: "cover" as const,
  },
  {
    path: "/api/magic-items",
    label: "Itens mágicos",
    desc: "Anéis, varinhas e relíquias",
    placeholder: "Bag of Holding...",
    image: magicItemImage("bag-of-holding"),
    fit: "contain" as const,
  },
];

export const Items: React.FC = () => {
  const [source, setSource] = useState(sources[0]);
  const [filter, setFilter] = useState("");
  const { list, loading, error } = useFilteredList(source.path, filter);
  const [item, setItem] = useState<Item>();
  const [loadingItem, setLoadingItem] = useState(false);
  const [failed, setFailed] = useState(false);
  const detailRef = useRef<HTMLElement>(null);

  async function loadItem(reference: Pick<ApiReference, "url">) {
    setLoadingItem(true);
    setFailed(false);
    if (window.matchMedia("(max-width: 900px)").matches) {
      detailRef.current?.scrollIntoView({ behavior: "smooth" });
    }
    try {
      setItem(await getItem(reference.url));
    } catch {
      setFailed(true);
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
    <div className={`${styles.page} ${styles.items}`}>
      <Navbar />
      <div className={styles.container}>
        <SearchPanel
          title="Arsenal"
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
              <Card
                key={option.path}
                size="small"
                fit={option.fit}
                thumbnail={option.image}
                title={option.label}
                desc={option.desc}
                active={option.path === source.path}
                onClick={() => setSource(option)}
              />
            ))}
          </div>
        </SearchPanel>

        <section ref={detailRef} className={styles.detail_section} aria-busy={loadingItem}>
          {loadingItem && <div className={styles.loading_bar} />}

          {failed && (
            <p className={styles.alert}>Não foi possível abrir esse item. Tente de novo.</p>
          )}

          {!item && (
            <div className={styles.showcase}>
              <header>
                <span className={styles.kicker}>Tesouros famosos</span>
                <h2>{loadingItem ? "Abrindo o item..." : "Escolha um item"}</h2>
                <p>Troque entre equipamentos e itens mágicos, ou abra um destes tesouros.</p>
              </header>
              <div className={styles.showcase_grid}>
                {featuredItems.map((featured) => (
                  <Card
                    key={featured.index}
                    size="medium"
                    fit="contain"
                    thumbnail={magicItemImage(featured.index)}
                    fallback={ddLogo}
                    title={featured.name}
                    tag={featured.tag}
                    onClick={() => loadItem({ url: magicItemUrl(featured.index) })}
                  />
                ))}
              </div>
            </div>
          )}

          {item && (
            <article className={styles.sheet}>
              <div className={styles.sheet_main}>
                <div className={`${styles.portrait} ${styles.portrait_item}`}>
                  <img
                    key={item.index}
                    src={item.image ? `${API_URL}${item.image}` : ddLogo}
                    alt={item.image ? item.name : ""}
                    className={item.image ? undefined : styles.placeholder}
                    onError={(e) => {
                      if (!e.currentTarget.src.endsWith(ddLogo)) {
                        e.currentTarget.src = ddLogo;
                        e.currentTarget.classList.add(styles.placeholder);
                      }
                    }}
                  />
                </div>
                <h1>{item.name}</h1>
                <div className={styles.chips}>
                  {item.equipment_category && <span>{item.equipment_category.name}</span>}
                  {item.weapon_category && <span>{item.weapon_category}</span>}
                  {item.armor_category && <span>{item.armor_category}</span>}
                  {item.rarity && <span>{item.rarity.name}</span>}
                </div>
                {!!item.properties?.length && (
                  <p className={styles.languages}>
                    <span>Propriedades</span>
                    {item.properties.map((property) => property.name).join(", ")}
                  </p>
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

                <button
                  type="button"
                  className={styles.back_to_showcase}
                  onClick={() => setItem(undefined)}
                >
                  ← Ver os tesouros famosos
                </button>
              </div>
            </article>
          )}
        </section>
      </div>
    </div>
  );
};
