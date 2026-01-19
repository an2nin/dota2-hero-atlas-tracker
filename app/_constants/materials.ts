export type MaterialRarity = "common" | "uncommon" | "rare";

export type MaterialDefinition = {
  name: string;
  rarity: MaterialRarity;
  image: string;
};

const normalize = (value: string) => value.trim().toLowerCase();

const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");

const commonMaterials = [
  "Monster Essence",
  "Monster Fur",
  "Monster Claws",
];

const uncommonMaterials = [
  "Odogaron Sinew",
  "Odogaron Hardfang",
  "Odogaron Scale",
  "Zinogre Electrofur",
  "Zinogre Deathly Shocker",
  "Zinogre Cortex",
  "Rathalos Carapace",
  "Rathalos Wing",
  "Rathalos Tail",
  "Kirin Thunderhorn",
  "Kirin Hide",
  "Kirin Mane",
  "Ancient Bone",
  "Kestodon Shell",
  "Bullfango Head",
  "Large Barrel",
  "Gunpowder",
  "Iron Ore",
];

const rareMaterials = [
  "Odogaron Shard",
  "Odogaron Mantle",
  "Zinogre Hardhorn",
  "Zinogre Skymerald",
  "Rathalos Ruby",
  "Rathalos Plate",
  "Kirin Azure Horn",
  "Large Elder Dragon Gem",
  "Wyvern Gem",
  "Warped Bone",
  "Sinister Cloth",
  "Devils Blight",
];

const commonSet = new Set(commonMaterials.map(normalize));
const uncommonSet = new Set(uncommonMaterials.map(normalize));
const rareSet = new Set(rareMaterials.map(normalize));

const rarityOrder: Record<MaterialRarity, number> = {
  common: 0,
  uncommon: 1,
  rare: 2,
};

export const materialsCatalog: MaterialDefinition[] = [
  ...commonMaterials.map((name) => ({
    name,
    rarity: "common" as const,
    image: `/images/materials/${slugify(name)}.svg`,
  })),
  ...uncommonMaterials.map((name) => ({
    name,
    rarity: "uncommon" as const,
    image: `/images/materials/${slugify(name)}.svg`,
  })),
  ...rareMaterials.map((name) => ({
    name,
    rarity: "rare" as const,
    image: `/images/materials/${slugify(name)}.svg`,
  })),
].sort((a, b) => {
  if (rarityOrder[a.rarity] !== rarityOrder[b.rarity]) {
    return rarityOrder[a.rarity] - rarityOrder[b.rarity];
  }
  return a.name.localeCompare(b.name);
});


export function getMaterialRarity(name: string): MaterialRarity {
  const normalized = normalize(name);
  if (commonSet.has(normalized)) return "common";
  if (rareSet.has(normalized)) return "rare";
  if (uncommonSet.has(normalized)) return "uncommon";
  throw new Error(`Unknown material: ${name}`);
}
