export interface Item {
  id: string;
  name: string;
  icon: string;
  category: string;
  description: string;
  effect?: {
    type: "boost_atk" | "boost_spa" | "boost_spe" | "boost_all_atk" | "boost_all_def"
      | "restore_hp" | "damage_user" | "reflect_damage" | "speed_lock" | "choice"
      | "survival" | "weather" | "status_cure" | "evasion" | "none";
    value?: number;
  };
}

export const ITEMS: Item[] = [
  // ── Choice ──────────────────────────────────────────────
  { id: "choice_band",   name: "Choice Band",   icon: "🎗️", category: "Choice",
    description: "+50% Atk, locked to first move used.",
    effect: { type: "choice", value: 1.5 } },
  { id: "choice_specs",  name: "Choice Specs",  icon: "👓", category: "Choice",
    description: "+50% SpA, locked to first move used.",
    effect: { type: "choice", value: 1.5 } },
  { id: "choice_scarf",  name: "Choice Scarf",  icon: "🧣", category: "Choice",
    description: "+50% Speed, locked to first move used.",
    effect: { type: "speed_lock", value: 1.5 } },

  // ── Offensive ───────────────────────────────────────────
  { id: "life_orb",      name: "Life Orb",      icon: "🔮", category: "Offensive",
    description: "+30% to all moves, but lose 10% HP each use.",
    effect: { type: "boost_all_atk", value: 1.3 } },
  { id: "muscle_band",   name: "Muscle Band",   icon: "💪", category: "Offensive",
    description: "+10% to physical moves.",
    effect: { type: "boost_atk", value: 1.1 } },
  { id: "wise_glasses",  name: "Wise Glasses",  icon: "🔬", category: "Offensive",
    description: "+10% to special moves.",
    effect: { type: "boost_spa", value: 1.1 } },
  { id: "expert_belt",   name: "Expert Belt",   icon: "🥋", category: "Offensive",
    description: "+20% damage when move is super effective.",
    effect: { type: "none" } },
  { id: "metronome",     name: "Metronome",     icon: "🎵", category: "Offensive",
    description: "Consecutively using the same move boosts power up to +100%.",
    effect: { type: "none" } },

  // ── Defensive ───────────────────────────────────────────
  { id: "leftovers",     name: "Leftovers",     icon: "🍕", category: "Defensive",
    description: "Restores 1/16 max HP every turn.",
    effect: { type: "restore_hp", value: 0.0625 } },
  { id: "black_sludge",  name: "Black Sludge",  icon: "🫧", category: "Defensive",
    description: "Restores 1/16 HP for Poison-types; deals damage otherwise.",
    effect: { type: "restore_hp", value: 0.0625 } },
  { id: "rocky_helmet",  name: "Rocky Helmet",  icon: "⛑️", category: "Defensive",
    description: "Damages attacker 1/6 HP when hit by contact moves.",
    effect: { type: "reflect_damage", value: 0.167 } },
  { id: "assault_vest",  name: "Assault Vest",  icon: "🦺", category: "Defensive",
    description: "+50% SpD, cannot use status moves.",
    effect: { type: "boost_all_def", value: 1.5 } },
  { id: "eviolite",      name: "Eviolite",      icon: "💎", category: "Defensive",
    description: "+50% Def and SpD for Pokémon that can still evolve.",
    effect: { type: "boost_all_def", value: 1.5 } },
  { id: "shed_shell",    name: "Shed Shell",    icon: "🐚", category: "Defensive",
    description: "Holder can always switch out regardless of trapping.",
    effect: { type: "none" } },

  // ── Survival ────────────────────────────────────────────
  { id: "focus_sash",    name: "Focus Sash",    icon: "🎖️", category: "Survival",
    description: "Survives any one-hit KO at full HP (single use).",
    effect: { type: "survival" } },
  { id: "focus_band",    name: "Focus Band",    icon: "🎀", category: "Survival",
    description: "10% chance to survive a hit that would KO.",
    effect: { type: "survival" } },
  { id: "air_balloon",   name: "Air Balloon",   icon: "🎈", category: "Survival",
    description: "Immune to Ground moves until hit.",
    effect: { type: "none" } },

  // ── Status Orbs ─────────────────────────────────────────
  { id: "flame_orb",     name: "Flame Orb",     icon: "🔥", category: "Status Orb",
    description: "Burns holder at end of each turn (good with Guts/Marvel Scale).",
    effect: { type: "none" } },
  { id: "toxic_orb",     name: "Toxic Orb",     icon: "☠️", category: "Status Orb",
    description: "Badly poisons holder at end of each turn (good with Poison Heal).",
    effect: { type: "none" } },

  // ── Berries ─────────────────────────────────────────────
  { id: "sitrus_berry",  name: "Sitrus Berry",  icon: "🍊", category: "Berry",
    description: "Restores 25% HP when below 50%.",
    effect: { type: "restore_hp", value: 0.25 } },
  { id: "lum_berry",     name: "Lum Berry",     icon: "🫐", category: "Berry",
    description: "Cures any status condition once.",
    effect: { type: "status_cure" } },
  { id: "salac_berry",   name: "Salac Berry",   icon: "🍇", category: "Berry",
    description: "+1 Speed when HP falls below 25% (single use).",
    effect: { type: "none" } },
  { id: "liechi_berry",  name: "Liechi Berry",  icon: "🍒", category: "Berry",
    description: "+1 Attack when HP falls below 25% (single use).",
    effect: { type: "none" } },
  { id: "petaya_berry",  name: "Petaya Berry",  icon: "🍓", category: "Berry",
    description: "+1 SpA when HP falls below 25% (single use).",
    effect: { type: "none" } },
  { id: "custap_berry",  name: "Custap Berry",  icon: "🍑", category: "Berry",
    description: "Move first in priority when HP falls below 25% (single use).",
    effect: { type: "none" } },
  { id: "aguav_berry",   name: "Aguav Berry",   icon: "🍈", category: "Berry",
    description: "Restores 1/3 HP when below 25%.",
    effect: { type: "restore_hp", value: 0.333 } },

  // ── Weather ─────────────────────────────────────────────
  { id: "heat_rock",     name: "Heat Rock",     icon: "🪨", category: "Weather",
    description: "Extends Sunny Day to 8 turns.",
    effect: { type: "weather" } },
  { id: "damp_rock",     name: "Damp Rock",     icon: "💧", category: "Weather",
    description: "Extends Rain Dance to 8 turns.",
    effect: { type: "weather" } },
  { id: "smooth_rock",   name: "Smooth Rock",   icon: "🪨", category: "Weather",
    description: "Extends Sandstorm to 8 turns.",
    effect: { type: "weather" } },
  { id: "icy_rock",      name: "Icy Rock",      icon: "🧊", category: "Weather",
    description: "Extends Hail to 8 turns.",
    effect: { type: "weather" } },

  // ── Mega / Z ─────────────────────────────────────────────
  { id: "charizardite_x",name: "Charizardite X",icon: "💠", category: "Mega Stone",
    description: "Allows Charizard to Mega Evolve into Mega Charizard X.",
    effect: { type: "none" } },
  { id: "charizardite_y",name: "Charizardite Y",icon: "🔶", category: "Mega Stone",
    description: "Allows Charizard to Mega Evolve into Mega Charizard Y.",
    effect: { type: "none" } },
  { id: "gardevoirite",  name: "Gardevoirite",  icon: "💜", category: "Mega Stone",
    description: "Allows Gardevoir to Mega Evolve.",
    effect: { type: "none" } },
  { id: "scizorite",     name: "Scizorite",     icon: "⚙️", category: "Mega Stone",
    description: "Allows Scizor to Mega Evolve.",
    effect: { type: "none" } },

  // ── Plates (Arceus) ──────────────────────────────────────
  { id: "flame_plate",   name: "Flame Plate",   icon: "🔥", category: "Plate",
    description: "Changes Arceus to Fire-type; boosts Fire moves +20%.",
    effect: { type: "none" } },
  { id: "earth_plate",   name: "Earth Plate",   icon: "🌍", category: "Plate",
    description: "Changes Arceus to Ground-type; boosts Ground moves +20%.",
    effect: { type: "none" } },
  { id: "sky_plate",     name: "Sky Plate",     icon: "🌤️", category: "Plate",
    description: "Changes Arceus to Flying-type; boosts Flying moves +20%.",
    effect: { type: "none" } },
  { id: "mind_plate",    name: "Mind Plate",    icon: "🧿", category: "Plate",
    description: "Changes Arceus to Psychic-type; boosts Psychic moves +20%.",
    effect: { type: "none" } },
  { id: "splash_plate",  name: "Splash Plate",  icon: "💧", category: "Plate",
    description: "Changes Arceus to Water-type; boosts Water moves +20%.",
    effect: { type: "none" } },
  { id: "meadow_plate",  name: "Meadow Plate",  icon: "🌿", category: "Plate",
    description: "Changes Arceus to Grass-type; boosts Grass moves +20%.",
    effect: { type: "none" } },
  { id: "draco_plate",   name: "Draco Plate",   icon: "🐉", category: "Plate",
    description: "Changes Arceus to Dragon-type; boosts Dragon moves +20%.",
    effect: { type: "none" } },
  { id: "iron_plate",    name: "Iron Plate",    icon: "🔩", category: "Plate",
    description: "Changes Arceus to Steel-type; boosts Steel moves +20%.",
    effect: { type: "none" } },
  { id: "pixie_plate",   name: "Pixie Plate",   icon: "🌸", category: "Plate",
    description: "Changes Arceus to Fairy-type; boosts Fairy moves +20%.",
    effect: { type: "none" } },

  // ── Misc ────────────────────────────────────────────────
  { id: "power_herb",    name: "Power Herb",    icon: "🌿", category: "Misc",
    description: "Makes a two-turn move execute immediately once (single use).",
    effect: { type: "none" } },
  { id: "white_herb",    name: "White Herb",    icon: "🌾", category: "Misc",
    description: "Restores any lowered stats once (single use).",
    effect: { type: "none" } },
  { id: "mental_herb",   name: "Mental Herb",   icon: "🧠", category: "Misc",
    description: "Cures infatuation and Taunt once (single use).",
    effect: { type: "none" } },
  { id: "wide_lens",     name: "Wide Lens",     icon: "🔭", category: "Misc",
    description: "+10% accuracy to all moves.",
    effect: { type: "none" } },
  { id: "zoom_lens",     name: "Zoom Lens",     icon: "🔍", category: "Misc",
    description: "+20% accuracy when moving last.",
    effect: { type: "none" } },
  { id: "bright_powder", name: "BrightPowder",  icon: "✨", category: "Misc",
    description: "-10% accuracy to opponents' moves targeting holder.",
    effect: { type: "evasion" } },
  { id: "quick_claw",    name: "Quick Claw",    icon: "⚡", category: "Misc",
    description: "20% chance to move first regardless of Speed.",
    effect: { type: "none" } },
  { id: "shell_bell",    name: "Shell Bell",    icon: "🐚", category: "Misc",
    description: "Restores 1/8 HP of damage dealt.",
    effect: { type: "restore_hp", value: 0.125 } },
  { id: "none",          name: "(No Item)",     icon: "—",  category: "None",
    description: "No held item.",
    effect: { type: "none" } },
];

export const ITEMS_BY_ID = Object.fromEntries(ITEMS.map(i => [i.id, i]));

export const ITEM_CATEGORIES = [...new Set(ITEMS.map(i => i.category))];
