export type MaterialRarity = "common" | "uncommon" | "rare";

const normalize = (value: string) => value.trim().toLowerCase();

const commonSet = new Set([
  "monster essence",
  "monster fur",
  "monster claws",
].map(normalize));

const rareSet = new Set([
  "odogaron shard",
  "odogaron mantle",
  "zinogre hardhorn",
  "zinogre skymerald",
  "rathalos ruby",
  "rathalos plate",
  "kirin azure horn",
  "large elder dragon gem",
  "wyvern gem",
  "warped bone",
  "wraped bone",
  "sinister cloth",
  "devil's blight",
].map(normalize));

export function getMaterialRarity(name: string): MaterialRarity {
  const normalized = normalize(name);
  if (commonSet.has(normalized)) return "common";
  if (rareSet.has(normalized)) return "rare";
  return "uncommon";
}
