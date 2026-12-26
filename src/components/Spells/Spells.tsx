import { useRef, useState } from "react";
import { ApiReference, Spell, getSpell } from "../../api/dnd";
import { useFilteredList } from "../../custom-hooks/hooks";
import {
  featuredSpells,
  schoolInfo,
  schoolSeal,
  spellLevel,
  spellUrl,
} from "../../data/featured";
import { Card } from "../Cards/Card";
import { Navbar } from "../Navbar/Navbar";
import { SearchPanel } from "../SearchPanel/SearchPanel";
import styles from "../../styles/browser.module.scss";

export const Spells: React.FC = () => {
  const [filter, setFilter] = useState("");
  const { list, loading, error } = useFilteredList("/api/spells", filter);
  const [spell, setSpell] = useState<Spell>();
  const [loadingSpell, setLoadingSpell] = useState(false);
  const [failed, setFailed] = useState(false);
  const detailRef = useRef<HTMLElement>(null);

  async function loadSpell(reference: Pick<ApiReference, "url">) {
    setLoadingSpell(true);
    setFailed(false);
    if (window.matchMedia("(max-width: 900px)").matches) {
      detailRef.current?.scrollIntoView({ behavior: "smooth" });
    }
    try {
      setSpell(await getSpell(reference.url));
    } catch {
      setFailed(true);
    } finally {
      setLoadingSpell(false);
    }
  }

  const school = spell ? schoolInfo(spell.school.index) : undefined;

  return (
    <div className={`${styles.page} ${styles.spells}`}>
      <Navbar />
      <div className={styles.container}>
        <SearchPanel
          title="Grimório"
          filter={filter}
          onFilterChange={setFilter}
          placeholder="Fireball..."
          items={list}
          loading={loading}
          error={error}
          selected={spell?.index}
          onSelect={loadSpell}
        />

        <section ref={detailRef} className={styles.detail_section} aria-busy={loadingSpell}>
          {loadingSpell && <div className={styles.loading_bar} />}

          {failed && (
            <p className={styles.alert}>Não foi possível abrir essa magia. Tente de novo.</p>
          )}

          {!spell && (
            <div className={styles.showcase}>
              <header>
                <span className={styles.kicker}>Magias da 5ª edição</span>
                <h2>{loadingSpell ? "Abrindo o grimório..." : "Escolha uma magia"}</h2>
                <p>Busque pelo nome na lista ou comece por uma das mais famosas.</p>
              </header>
              <div className={styles.showcase_grid}>
                {featuredSpells.map((featured) => (
                  <Card
                    key={featured.index}
                    size="medium"
                    thumbnail={schoolSeal(featured.school)}
                    title={featured.name}
                    desc={schoolInfo(featured.school).label}
                    tag={spellLevel(featured.level)}
                    onClick={() => loadSpell({ url: spellUrl(featured.index) })}
                  />
                ))}
              </div>
            </div>
          )}

          {spell && school && (
            <article className={styles.sheet}>
              <div className={styles.sheet_main}>
                <div className={styles.portrait}>
                  <img key={spell.index} src={schoolSeal(spell.school.index)} alt="" />
                </div>
                <h1>{spell.name}</h1>
                <div className={styles.chips}>
                  <span>{spellLevel(spell.level)}</span>
                  <span>{school.label}</span>
                  {spell.concentration && <span>Concentração</span>}
                  {spell.ritual && <span>Ritual</span>}
                </div>
                {!!spell.classes?.length && (
                  <p className={styles.languages}>
                    <span>Classes</span>
                    {spell.classes.map((c) => c.name).join(", ")}
                  </p>
                )}
              </div>

              <div className={styles.sheet_details}>
                <div className={styles.badges}>
                  <div>
                    <span>Tempo de conjuração</span>
                    <strong>{spell.casting_time}</strong>
                  </div>
                  <div>
                    <span>Alcance</span>
                    <strong>{spell.range}</strong>
                  </div>
                  <div>
                    <span>Componentes</span>
                    <strong>{spell.components.join(", ")}</strong>
                  </div>
                  <div>
                    <span>Duração</span>
                    <strong>{spell.duration}</strong>
                  </div>
                </div>

                <div className={styles.entries}>
                  <h2>Descrição</h2>
                  {spell.desc.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {!!spell.higher_level?.length && (
                  <div className={styles.entries}>
                    <h2>Em níveis superiores</h2>
                    {spell.higher_level.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                )}

                {spell.material && (
                  <div className={styles.entries}>
                    <h2>Material</h2>
                    <p>{spell.material}</p>
                  </div>
                )}

                <button
                  type="button"
                  className={styles.back_to_showcase}
                  onClick={() => setSpell(undefined)}
                >
                  ← Ver as magias famosas
                </button>
              </div>
            </article>
          )}
        </section>
      </div>
    </div>
  );
};
