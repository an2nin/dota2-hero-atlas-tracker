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
  "sinister cloth",
  "devils blight",
].map(normalize));

const uncommonSet = new Set([
  "odogaron sinew",
  "odogaron hardfang",
  "odogaron scale",
  "zinogre electrofur",
  "zinogre deathly shocker",
  "zinogre cortex",
  "rathalos carapace",
  "rathalos wing",
  "rathalos tail",
  "kirin thunderhorn",
  "kirin hide",
  "kirin mane",
  "ancient bone",
  "kestodon shell",
  "bullfango head",
  "large barrel",
  "gunpowder",
  "iron ore",
].map(normalize));


export function getMaterialRarity(name: string): MaterialRarity {
  const normalized = normalize(name);
  if (commonSet.has(normalized)) return "common";
  if (rareSet.has(normalized)) return "rare";
  if (uncommonSet.has(normalized)) return "uncommon";
  throw new Error(`Unknown material: ${name}`);
}
