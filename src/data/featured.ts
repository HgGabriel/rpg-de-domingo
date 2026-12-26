import { API_URL } from "../api/dnd";

// Vitrines da tela vazia: criaturas e itens clássicos, com a arte da própria API.
// Só entram itens que têm imagem na API (nem todo item mágico tem).
export interface FeaturedMonster {
  index: string;
  name: string;
  type: string;
}

export const featuredMonsters: FeaturedMonster[] = [
  { index: "owlbear", name: "Owlbear", type: "monstrosity" },
  { index: "adult-red-dragon", name: "Adult Red Dragon", type: "dragon" },
  { index: "lich", name: "Lich", type: "undead" },
  { index: "mimic", name: "Mimic", type: "monstrosity" },
  { index: "gelatinous-cube", name: "Gelatinous Cube", type: "ooze" },
  { index: "aboleth", name: "Aboleth", type: "aberration" },
  { index: "kraken", name: "Kraken", type: "monstrosity" },
  { index: "treant", name: "Treant", type: "plant" },
];

export interface FeaturedItem {
  index: string;
  name: string;
  tag: string;
}

export const featuredItems: FeaturedItem[] = [
  { index: "bag-of-holding", name: "Bag of Holding", tag: "Incomum" },
  { index: "boots-of-speed", name: "Boots of Speed", tag: "Muito raro" },
  { index: "deck-of-many-things", name: "Deck of Many Things", tag: "Lendário" },
  { index: "cloak-of-elvenkind", name: "Cloak of Elvenkind", tag: "Incomum" },
];

export const monsterImage = (index: string) => `${API_URL}/api/images/monsters/${index}.png`;
export const monsterUrl = (index: string) => `/api/2014/monsters/${index}`;
export const magicItemImage = (index: string) => `${API_URL}/api/images/magic-items/${index}.png`;
export const magicItemUrl = (index: string) => `/api/2014/magic-items/${index}`;
