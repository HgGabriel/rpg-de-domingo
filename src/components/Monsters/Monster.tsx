import { useRef, useState } from "react";
import { API_URL, ApiReference, Monster as MonsterData, getMonster } from "../../api/dnd";
import { useFilteredList } from "../../custom-hooks/hooks";
import { featuredMonsters, monsterImage, monsterUrl } from "../../data/featured";
import { Card } from "../Cards/Card";
import { Navbar } from "../Navbar/Navbar";
import { SearchPanel } from "../SearchPanel/SearchPanel";
import styles from "../../styles/browser.module.scss";

// Imagem por tipo, para os monstros que a API não tem foto.
const typeIcons = import.meta.glob<string>("../../assets/icons/*.jpg", {
  eager: true,
  import: "default",
});
const iconFor = (type: string) =>
  typeIcons[`../../assets/icons/${type.toLowerCase().split(" ")[0]}.jpg`];

const abilities: { key: keyof MonsterData; label: string }[] = [
  { key: "strength", label: "FOR" },
  { key: "dexterity", label: "DES" },
  { key: "constitution", label: "CON" },
  { key: "intelligence", label: "INT" },
  { key: "wisdom", label: "SAB" },
  { key: "charisma", label: "CAR" },
];

const modifier = (score: number) => {
  const mod = Math.floor((score - 10) / 2);
  return mod >= 0 ? `+${mod}` : `${mod}`;
};

const formatSpeed = (speed: Record<string, string>) =>
  Object.entries(speed)
    .filter(([, value]) => typeof value === "string")
    .map(([kind, value]) => (kind === "walk" ? value : `${kind} ${value}`))
    .join(", ");

const formatChallenge = (cr: number) =>
  cr === 0.125 ? "1/8" : cr === 0.25 ? "1/4" : cr === 0.5 ? "1/2" : `${cr}`;

export const Monster: React.FC = () => {
  const [filter, setFilter] = useState("");
  const { list, loading, error } = useFilteredList("/api/monsters", filter);
  const [monster, setMonster] = useState<MonsterData>();
  const [loadingMonster, setLoadingMonster] = useState(false);
  const [failed, setFailed] = useState(false);
  const detailRef = useRef<HTMLElement>(null);

  async function loadMonster(item: Pick<ApiReference, "url">) {
    setLoadingMonster(true);
    setFailed(false);
    // No celular a ficha fica embaixo da lista: leva a pessoa até ela.
    if (window.matchMedia("(max-width: 900px)").matches) {
      detailRef.current?.scrollIntoView({ behavior: "smooth" });
    }
    try {
      setMonster(await getMonster(item.url));
    } catch {
      setFailed(true);
    } finally {
      setLoadingMonster(false);
    }
  }

  const image = monster
    ? monster.image
      ? `${API_URL}${monster.image}`
      : iconFor(monster.type)
    : undefined;

  return (
    <div className={`${styles.page} ${styles.monsters}`}>
      <Navbar />
      <div className={styles.container}>
        <SearchPanel
          title="Bestiário"
          filter={filter}
          onFilterChange={setFilter}
          placeholder="Aboleth..."
          items={list}
          loading={loading}
          error={error}
          selected={monster?.index}
          onSelect={loadMonster}
        />

        <section ref={detailRef} className={styles.detail_section} aria-busy={loadingMonster}>
          {loadingMonster && <div className={styles.loading_bar} />}

          {failed && (
            <p className={styles.alert}>Não foi possível abrir essa ficha. Tente de novo.</p>
          )}

          {!monster && (
            <div className={styles.showcase}>
              <header>
                <span className={styles.kicker}>Encontros clássicos</span>
                <h2>{loadingMonster ? "Abrindo a ficha..." : "Escolha um monstro"}</h2>
                <p>Busque pelo nome na lista ou comece por um destes.</p>
              </header>
              <div className={styles.showcase_grid}>
                {featuredMonsters.map((featured) => (
                  <Card
                    key={featured.index}
                    size="medium"
                    thumbnail={monsterImage(featured.index)}
                    fallback={iconFor(featured.type)}
                    title={featured.name}
                    tag={featured.tag}
                    onClick={() => loadMonster({ url: monsterUrl(featured.index) })}
                  />
                ))}
              </div>
            </div>
          )}

          {monster && (
            <article className={styles.sheet}>
              <div className={styles.sheet_main}>
                <div className={styles.portrait}>
                  {image && (
                    <img
                      key={monster.index}
                      src={image}
                      alt={monster.name}
                      onError={(e) => {
                        const fallback = iconFor(monster.type);
                        if (fallback && e.currentTarget.src !== fallback) {
                          e.currentTarget.src = fallback;
                        }
                      }}
                    />
                  )}
                </div>
                <h1>{monster.name}</h1>
                <div className={styles.chips}>
                  <span>{monster.size}</span>
                  <span>{monster.type}</span>
                  <span>{monster.alignment}</span>
                </div>
                <div className={styles.health_bar}>
                  <span>Pontos de vida</span>
                  <strong>{monster.hit_points}</strong>
                  <small>{monster.hit_dice}</small>
                </div>
                <p className={styles.languages}>
                  <span>Idiomas</span>
                  {monster.languages || "nenhum"}
                </p>
              </div>

              <div className={styles.sheet_details}>
                <div className={styles.badges}>
                  <div>
                    <span>Classe de armadura</span>
                    <strong>{monster.armor_class[0]?.value ?? "-"}</strong>
                  </div>
                  <div>
                    <span>Deslocamento</span>
                    <strong>{formatSpeed(monster.speed) || "-"}</strong>
                  </div>
                  <div>
                    <span>Nível de desafio</span>
                    <strong>{formatChallenge(monster.challenge_rating)}</strong>
                  </div>
                  <div>
                    <span>XP</span>
                    <strong>{monster.xp.toLocaleString("pt-BR")}</strong>
                  </div>
                </div>

                <div className={styles.abilities}>
                  {abilities.map(({ key, label }) => {
                    const score = monster[key] as number;
                    return (
                      <div key={key}>
                        <span>{label}</span>
                        <strong>{score}</strong>
                        <small>{modifier(score)}</small>
                      </div>
                    );
                  })}
                </div>

                {!!monster.special_abilities?.length && (
                  <div className={styles.entries}>
                    <h2>Habilidades</h2>
                    {monster.special_abilities.map((ability) => (
                      <p key={ability.name}>
                        <strong>{ability.name}.</strong> {ability.desc}
                      </p>
                    ))}
                  </div>
                )}

                {!!monster.actions?.length && (
                  <div className={styles.entries}>
                    <h2>Ações</h2>
                    {monster.actions.map((action) => (
                      <p key={action.name}>
                        <strong>{action.name}.</strong> {action.desc}
                      </p>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  className={styles.back_to_showcase}
                  onClick={() => setMonster(undefined)}
                >
                  ← Ver os encontros clássicos
                </button>
              </div>
            </article>
          )}
        </section>
      </div>
    </div>
  );
};
