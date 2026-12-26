import { API_URL } from "../api/dnd";

// Vitrines da tela vazia: criaturas e itens clássicos, com a arte da própria API.
export interface FeaturedMonster {
  index: string;
  name: string;
  type: string;
  tag: string;
}

export const featuredMonsters: FeaturedMonster[] = [
  { index: "owlbear", name: "Owlbear", type: "monstrosity", tag: "ND 3" },
  { index: "adult-red-dragon", name: "Adult Red Dragon", type: "dragon", tag: "ND 17" },
  { index: "lich", name: "Lich", type: "undead", tag: "ND 21" },
  { index: "mimic", name: "Mimic", type: "monstrosity", tag: "ND 2" },
  { index: "gelatinous-cube", name: "Gelatinous Cube", type: "ooze", tag: "ND 2" },
  { index: "aboleth", name: "Aboleth", type: "aberration", tag: "ND 10" },
  { index: "goblin", name: "Goblin", type: "humanoid", tag: "ND 1/4" },
  { index: "treant", name: "Treant", type: "plant", tag: "ND 9" },
];

export interface FeaturedItem {
  index: string;
  name: string;
  tag: string;
}

export const featuredItems: FeaturedItem[] = [
  { index: "bag-of-holding", name: "Bag of Holding", tag: "Incomum" },
  { index: "vorpal-sword", name: "Vorpal Sword", tag: "Lendário" },
  { index: "wand-of-fireballs", name: "Wand of Fireballs", tag: "Raro" },
  { index: "ring-of-invisibility", name: "Ring of Invisibility", tag: "Lendário" },
  { index: "boots-of-speed", name: "Boots of Speed", tag: "Muito raro" },
  { index: "deck-of-many-things", name: "Deck of Many Things", tag: "Lendário" },
  { index: "cloak-of-elvenkind", name: "Cloak of Elvenkind", tag: "Incomum" },
  { index: "staff-of-the-magi", name: "Staff of the Magi", tag: "Lendário" },
];

export const monsterImage = (index: string) => `${API_URL}/api/images/monsters/${index}.png`;
export const monsterUrl = (index: string) => `/api/2014/monsters/${index}`;
export const magicItemImage = (index: string) => `${API_URL}/api/images/magic-items/${index}.png`;
export const magicItemUrl = (index: string) => `/api/2014/magic-items/${index}`;
