import { useState } from "react";
import { API_URL, ApiReference, Monster as MonsterData, getMonster } from "../../api/dnd";
import { useFilteredList } from "../../custom-hooks/hooks";
import { SearchPanel } from "../SearchPanel/SearchPanel";
import styles from "../../styles/browser.module.scss";

// Imagem por tipo, para os monstros que a API não tem foto.
const typeIcons = import.meta.glob<string>("../../assets/icons/*.jpg", {
  eager: true,
  import: "default",
});
const iconFor = (type: string) =>
  typeIcons[`../../assets/icons/${type.toLowerCase()}.jpg`];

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

  async function loadMonster(item: ApiReference) {
    setLoadingMonster(true);
    try {
      setMonster(await getMonster(item.url));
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
    <div className={`${styles.container} ${styles.monsters}`}>
      <SearchPanel
        filter={filter}
        onFilterChange={setFilter}
        placeholder="Aboleth..."
        items={list}
        loading={loading}
        error={error}
        selected={monster?.index}
        onSelect={loadMonster}
      />

      <section className={styles.detail_section}>
        {!monster && (
          <div className={styles.empty_state}>
            <h2>{loadingMonster ? "Abrindo a ficha..." : "Escolha um monstro"}</h2>
            <p>Busque pelo nome na lista ao lado para ver a ficha completa.</p>
          </div>
        )}

        {monster && (
          <div className={styles.sheet}>
            <div className={styles.sheet_main}>
              <h1>{monster.name}</h1>
              {image && <img src={image} alt={monster.name} />}
              <h3 className={styles.health_bar}>
                {monster.hit_points} PV <span className={styles.dice}>({monster.hit_dice})</span>
              </h3>
              <h4>
                Alinhamento: <span className={styles.stats}>{monster.alignment}</span>
              </h4>
              <h4>
                Tipo: <span className={styles.stats}>{monster.type}</span>
              </h4>
              <h4>
                Tamanho: <span className={styles.stats}>{monster.size}</span>
              </h4>
              <h4>
                Idiomas: <span className={styles.stats}>{monster.languages || "nenhum"}</span>
              </h4>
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
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
