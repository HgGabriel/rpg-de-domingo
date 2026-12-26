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

// Magias não têm arte na API: cada escola ganha um selo arcano com cor própria.
export interface FeaturedSpell {
  index: string;
  name: string;
  level: number;
  school: string;
}

export const featuredSpells: FeaturedSpell[] = [
  { index: "fireball", name: "Fireball", level: 3, school: "evocation" },
  { index: "magic-missile", name: "Magic Missile", level: 1, school: "evocation" },
  { index: "cure-wounds", name: "Cure Wounds", level: 1, school: "evocation" },
  { index: "shield", name: "Shield", level: 1, school: "abjuration" },
  { index: "counterspell", name: "Counterspell", level: 3, school: "abjuration" },
  { index: "invisibility", name: "Invisibility", level: 2, school: "illusion" },
  { index: "animate-dead", name: "Animate Dead", level: 3, school: "necromancy" },
  { index: "wish", name: "Wish", level: 9, school: "conjuration" },
];

export const spellUrl = (index: string) => `/api/2014/spells/${index}`;

export const spellLevel = (level: number) => (level === 0 ? "Truque" : `Nível ${level}`);

const schools: Record<string, { color: string; glyph: string; label: string }> = {
  abjuration: { color: "#4f8fd6", glyph: "◈", label: "Abjuração" },
  conjuration: { color: "#d6a24f", glyph: "✦", label: "Conjuração" },
  divination: { color: "#9fd0e8", glyph: "◉", label: "Adivinhação" },
  enchantment: { color: "#d65fa8", glyph: "❦", label: "Encantamento" },
  evocation: { color: "#e0562f", glyph: "✸", label: "Evocação" },
  illusion: { color: "#9a6be0", glyph: "◐", label: "Ilusão" },
  necromancy: { color: "#6fbf73", glyph: "☠", label: "Necromancia" },
  transmutation: { color: "#e0c04f", glyph: "⟁", label: "Transmutação" },
};

export const schoolInfo = (school: string) =>
  schools[school.toLowerCase()] ?? { color: "#EA906C", glyph: "✦", label: school };

/** Selo arcano em SVG para a escola da magia, usado como imagem do card e da ficha. */
export const schoolSeal = (school: string) => {
  const { color, glyph } = schoolInfo(school);
  const ticks = Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI) / 12;
    const r1 = 150;
    const r2 = i % 2 ? 158 : 166;
    return `<line x1="${200 + r1 * Math.cos(a)}" y1="${200 + r1 * Math.sin(a)}" x2="${200 + r2 * Math.cos(a)}" y2="${200 + r2 * Math.sin(a)}"/>`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
<defs><radialGradient id="g" cx="50%" cy="45%" r="65%"><stop offset="0" stop-color="${color}" stop-opacity="0.55"/><stop offset="0.55" stop-color="#2B2A4C"/><stop offset="1" stop-color="#0b0a1a"/></radialGradient></defs>
<rect width="400" height="400" fill="url(#g)"/>
<g fill="none" stroke="${color}" stroke-opacity="0.75" stroke-width="2">
<circle cx="200" cy="200" r="170"/><circle cx="200" cy="200" r="146" stroke-dasharray="4 8"/><circle cx="200" cy="200" r="104"/>
<polygon points="200,58 323,271 77,271" stroke-opacity="0.45"/><polygon points="200,342 77,129 323,129" stroke-opacity="0.45"/>
${ticks}</g>
<text x="200" y="232" text-anchor="middle" font-size="96" fill="${color}" font-family="serif">${glyph}</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};
