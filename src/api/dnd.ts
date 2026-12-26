import axios from "axios";

export const API_URL = "https://www.dnd5eapi.co";

const api = axios.create({ baseURL: API_URL });

export interface ApiReference {
  index: string;
  name: string;
  url: string;
}

interface ApiList {
  count: number;
  results: ApiReference[];
}

export interface Monster {
  index: string;
  name: string;
  image?: string;
  size: string;
  type: string;
  alignment: string;
  armor_class: { type: string; value: number }[];
  hit_points: number;
  hit_dice: string;
  speed: Record<string, string>;
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
  languages: string;
  challenge_rating: number;
  xp: number;
  special_abilities?: { name: string; desc: string }[];
  actions?: { name: string; desc: string }[];
}

export interface Item {
  index: string;
  name: string;
  image?: string;
  equipment_category?: ApiReference;
  rarity?: { name: string };
  cost?: { quantity: number; unit: string };
  weight?: number;
  desc?: string[];
  damage?: { damage_dice: string; damage_type: ApiReference };
  armor_class?: { base: number; dex_bonus: boolean; max_bonus?: number };
  weapon_category?: string;
  armor_category?: string;
  properties?: ApiReference[];
}

export interface Spell {
  index: string;
  name: string;
  level: number;
  school: ApiReference;
  desc: string[];
  higher_level?: string[];
  range: string;
  components: string[];
  material?: string;
  ritual: boolean;
  concentration: boolean;
  duration: string;
  casting_time: string;
  classes?: ApiReference[];
}

// Guarda as respostas já buscadas, para não pedir de novo o mesmo recurso.
const cache = new Map<string, unknown>();

async function get<T>(path: string): Promise<T> {
  if (cache.has(path)) return cache.get(path) as T;
  const { data } = await api.get<T>(path);
  cache.set(path, data);
  return data;
}

export const getList = async (path: string) =>
  (await get<ApiList>(path)).results;

export const getMonster = (url: string) => get<Monster>(url);

export const getItem = (url: string) => get<Item>(url);

export const getSpell = (url: string) => get<Spell>(url);
