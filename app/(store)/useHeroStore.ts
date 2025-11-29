import { create } from "zustand";
import {
  StateStorage,
  createJSONStorage,
  persist,
} from "zustand/middleware";

export type Hero = {
  id: string;
  name: string;
  image: string;
};

type HeroState = {
  heroes: Hero[];
  completedIds: Record<string, boolean>;
  hasHydrated: boolean;
  setHasHydrated: (hasHydrated: boolean) => void;
  toggleCompletion: (id: string) => void;
  resetProgress: () => void;
};

const fallbackStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

const heroImage = (slug: string) =>
  `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${slug}.png`;

const defaultHeroes: Hero[] = [
  { id: "abaddon", name: "Abaddon", image: heroImage("abaddon") },
  { id: "alchemist", name: "Alchemist", image: heroImage("alchemist") },
  {
    id: "ancient-apparition",
    name: "Ancient Apparition",
    image: heroImage("ancient_apparition"),
  },
  { id: "anti-mage", name: "Anti-Mage", image: heroImage("antimage") },
  { id: "arc-warden", name: "Arc Warden", image: heroImage("arc_warden") },
  { id: "axe", name: "Axe", image: heroImage("axe") },
  { id: "bane", name: "Bane", image: heroImage("bane") },
  { id: "batrider", name: "Batrider", image: heroImage("batrider") },
  { id: "beastmaster", name: "Beastmaster", image: heroImage("beastmaster") },
  { id: "bloodseeker", name: "Bloodseeker", image: heroImage("bloodseeker") },
  {
    id: "bounty-hunter",
    name: "Bounty Hunter",
    image: heroImage("bounty_hunter"),
  },
  { id: "brewmaster", name: "Brewmaster", image: heroImage("brewmaster") },
  { id: "bristleback", name: "Bristleback", image: heroImage("bristleback") },
  { id: "broodmother", name: "Broodmother", image: heroImage("broodmother") },
  {
    id: "centaur-warrunner",
    name: "Centaur Warrunner",
    image: heroImage("centaur"),
  },
  {
    id: "chaos-knight",
    name: "Chaos Knight",
    image: heroImage("chaos_knight"),
  },
  { id: "chen", name: "Chen", image: heroImage("chen") },
  { id: "clinkz", name: "Clinkz", image: heroImage("clinkz") },
  { id: "clockwerk", name: "Clockwerk", image: heroImage("rattletrap") },
  {
    id: "crystal-maiden",
    name: "Crystal Maiden",
    image: heroImage("crystal_maiden"),
  },
  {
    id: "dark-seer",
    name: "Dark Seer",
    image: heroImage("dark_seer"),
  },
  {
    id: "dark-willow",
    name: "Dark Willow",
    image: heroImage("dark_willow"),
  },
  {
    id: "dawnbreaker",
    name: "Dawnbreaker",
    image: heroImage("dawnbreaker"),
  },
  { id: "dazzle", name: "Dazzle", image: heroImage("dazzle") },
  {
    id: "death-prophet",
    name: "Death Prophet",
    image: heroImage("death_prophet"),
  },
  { id: "disruptor", name: "Disruptor", image: heroImage("disruptor") },
  { id: "doom", name: "Doom", image: heroImage("doom_bringer") },
  {
    id: "dragon-knight",
    name: "Dragon Knight",
    image: heroImage("dragon_knight"),
  },
  {
    id: "drow-ranger",
    name: "Drow Ranger",
    image: heroImage("drow_ranger"),
  },
  {
    id: "earth-spirit",
    name: "Earth Spirit",
    image: heroImage("earth_spirit"),
  },
  {
    id: "earthshaker",
    name: "Earthshaker",
    image: heroImage("earthshaker"),
  },
  {
    id: "elder-titan",
    name: "Elder Titan",
    image: heroImage("elder_titan"),
  },
  {
    id: "ember-spirit",
    name: "Ember Spirit",
    image: heroImage("ember_spirit"),
  },
  {
    id: "enchantress",
    name: "Enchantress",
    image: heroImage("enchantress"),
  },
  { id: "enigma", name: "Enigma", image: heroImage("enigma") },
  {
    id: "faceless-void",
    name: "Faceless Void",
    image: heroImage("faceless_void"),
  },
  { id: "grimstroke", name: "Grimstroke", image: heroImage("grimstroke") },
  { id: "gyrocopter", name: "Gyrocopter", image: heroImage("gyrocopter") },
  { id: "hoodwink", name: "Hoodwink", image: heroImage("hoodwink") },
  { id: "huskar", name: "Huskar", image: heroImage("huskar") },
  { id: "invoker", name: "Invoker", image: heroImage("invoker") },
  { id: "io", name: "Io", image: heroImage("wisp") },
  { id: "jakiro", name: "Jakiro", image: heroImage("jakiro") },
  { id: "juggernaut", name: "Juggernaut", image: heroImage("juggernaut") },
  {
    id: "keeper-of-the-light",
    name: "Keeper of the Light",
    image: heroImage("keeper_of_the_light"),
  },
  { id: "kunkka", name: "Kunkka", image: heroImage("kunkka") },
  {
    id: "legion-commander",
    name: "Legion Commander",
    image: heroImage("legion_commander"),
  },
  { id: "leshrac", name: "Leshrac", image: heroImage("leshrac") },
  { id: "lich", name: "Lich", image: heroImage("lich") },
  {
    id: "lifestealer",
    name: "Lifestealer",
    image: heroImage("life_stealer"),
  },
  { id: "lina", name: "Lina", image: heroImage("lina") },
  { id: "lion", name: "Lion", image: heroImage("lion") },
  {
    id: "lone-druid",
    name: "Lone Druid",
    image: heroImage("lone_druid"),
  },
  { id: "luna", name: "Luna", image: heroImage("luna") },
  { id: "lycan", name: "Lycan", image: heroImage("lycan") },
  { id: "magnus", name: "Magnus", image: heroImage("magnataur") },
  { id: "marci", name: "Marci", image: heroImage("marci") },
  { id: "mars", name: "Mars", image: heroImage("mars") },
  { id: "medusa", name: "Medusa", image: heroImage("medusa") },
  { id: "meepo", name: "Meepo", image: heroImage("meepo") },
  { id: "mirana", name: "Mirana", image: heroImage("mirana") },
  { id: "monkey-king", name: "Monkey King", image: heroImage("monkey_king") },
  {
    id: "morphling",
    name: "Morphling",
    image: heroImage("morphling"),
  },
  { id: "muerta", name: "Muerta", image: heroImage("muerta") },
  { id: "naga-siren", name: "Naga Siren", image: heroImage("naga_siren") },
  {
    id: "natures-prophet",
    name: "Nature's Prophet",
    image: heroImage("furion"),
  },
  {
    id: "necrophos",
    name: "Necrophos",
    image: heroImage("necrolyte"),
  },
  {
    id: "night-stalker",
    name: "Night Stalker",
    image: heroImage("night_stalker"),
  },
  {
    id: "nyx-assassin",
    name: "Nyx Assassin",
    image: heroImage("nyx_assassin"),
  },
  { id: "ogre-magi", name: "Ogre Magi", image: heroImage("ogre_magi") },
  {
    id: "omniknight",
    name: "Omniknight",
    image: heroImage("omniknight"),
  },
  { id: "oracle", name: "Oracle", image: heroImage("oracle") },
  {
    id: "outworld-destroyer",
    name: "Outworld Destroyer",
    image: heroImage("obsidian_destroyer"),
  },
  { id: "pangolier", name: "Pangolier", image: heroImage("pangolier") },
  {
    id: "phantom-assassin",
    name: "Phantom Assassin",
    image: heroImage("phantom_assassin"),
  },
  {
    id: "phantom-lancer",
    name: "Phantom Lancer",
    image: heroImage("phantom_lancer"),
  },
  { id: "phoenix", name: "Phoenix", image: heroImage("phoenix") },
  {
    id: "primal-beast",
    name: "Primal Beast",
    image: heroImage("primal_beast"),
  },
  { id: "puck", name: "Puck", image: heroImage("puck") },
  { id: "pudge", name: "Pudge", image: heroImage("pudge") },
  { id: "pugna", name: "Pugna", image: heroImage("pugna") },
  {
    id: "queen-of-pain",
    name: "Queen of Pain",
    image: heroImage("queenofpain"),
  },
  { id: "razor", name: "Razor", image: heroImage("razor") },
  { id: "riki", name: "Riki", image: heroImage("riki") },
  { id: "ringmaster", name: "Ringmaster", image: heroImage("ringmaster") },
  { id: "rubick", name: "Rubick", image: heroImage("rubick") },
  { id: "sand-king", name: "Sand King", image: heroImage("sand_king") },
  {
    id: "shadow-demon",
    name: "Shadow Demon",
    image: heroImage("shadow_demon"),
  },
  {
    id: "shadow-fiend",
    name: "Shadow Fiend",
    image: heroImage("nevermore"),
  },
  {
    id: "shadow-shaman",
    name: "Shadow Shaman",
    image: heroImage("shadow_shaman"),
  },
  { id: "silencer", name: "Silencer", image: heroImage("silencer") },
  {
    id: "skywrath-mage",
    name: "Skywrath Mage",
    image: heroImage("skywrath_mage"),
  },
  { id: "slardar", name: "Slardar", image: heroImage("slardar") },
  { id: "slark", name: "Slark", image: heroImage("slark") },
  {
    id: "snapfire",
    name: "Snapfire",
    image: heroImage("snapfire"),
  },
  { id: "sniper", name: "Sniper", image: heroImage("sniper") },
  { id: "spectre", name: "Spectre", image: heroImage("spectre") },
  {
    id: "spirit-breaker",
    name: "Spirit Breaker",
    image: heroImage("spirit_breaker"),
  },
  { id: "storm-spirit", name: "Storm Spirit", image: heroImage("storm_spirit") },
  { id: "sven", name: "Sven", image: heroImage("sven") },
  { id: "techies", name: "Techies", image: heroImage("techies") },
  {
    id: "templar-assassin",
    name: "Templar Assassin",
    image: heroImage("templar_assassin"),
  },
  {
    id: "terrorblade",
    name: "Terrorblade",
    image: heroImage("terrorblade"),
  },
  {
    id: "tidehunter",
    name: "Tidehunter",
    image: heroImage("tidehunter"),
  },
  {
    id: "timbersaw",
    name: "Timbersaw",
    image: heroImage("shredder"),
  },
  { id: "tinker", name: "Tinker", image: heroImage("tinker") },
  { id: "tiny", name: "Tiny", image: heroImage("tiny") },
  {
    id: "treant-protector",
    name: "Treant Protector",
    image: heroImage("treant"),
  },
  {
    id: "troll-warlord",
    name: "Troll Warlord",
    image: heroImage("troll_warlord"),
  },
  { id: "tusk", name: "Tusk", image: heroImage("tusk") },
  {
    id: "underlord",
    name: "Underlord",
    image: heroImage("abyssal_underlord"),
  },
  { id: "undying", name: "Undying", image: heroImage("undying") },
  { id: "ursa", name: "Ursa", image: heroImage("ursa") },
  {
    id: "vengeful-spirit",
    name: "Vengeful Spirit",
    image: heroImage("vengefulspirit"),
  },
  {
    id: "venomancer",
    name: "Venomancer",
    image: heroImage("venomancer"),
  },
  { id: "viper", name: "Viper", image: heroImage("viper") },
  { id: "visage", name: "Visage", image: heroImage("visage") },
  { id: "void-spirit", name: "Void Spirit", image: heroImage("void_spirit") },
  { id: "warlock", name: "Warlock", image: heroImage("warlock") },
  { id: "weaver", name: "Weaver", image: heroImage("weaver") },
  {
    id: "windranger",
    name: "Windranger",
    image: heroImage("windrunner"),
  },
  {
    id: "winter-wyvern",
    name: "Winter Wyvern",
    image: heroImage("winter_wyvern"),
  },
  {
    id: "witch-doctor",
    name: "Witch Doctor",
    image: heroImage("witch_doctor"),
  },
  {
    id: "wraith-king",
    name: "Wraith King",
    image: heroImage("skeleton_king"),
  },
  { id: "zeus", name: "Zeus", image: heroImage("zuus") },
];

export const useHeroStore = create<HeroState>()(
  persist(
    (set, get) => ({
      heroes: defaultHeroes,
      completedIds: {},
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      toggleCompletion: (id) => {
        const currentlyCompleted = get().completedIds[id] ?? false;
        set((state) => ({
          completedIds: {
            ...state.completedIds,
            [id]: !currentlyCompleted,
          },
        }));
      },
      resetProgress: () => set({ completedIds: {} }),
    }),
    {
      name: "hero-atlas-tracker",
      version: 2,
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? localStorage : fallbackStorage,
      ),
      partialize: (state) => ({ completedIds: state.completedIds}),
    },
  ),
);
