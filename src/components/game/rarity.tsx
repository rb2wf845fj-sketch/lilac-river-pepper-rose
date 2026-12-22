import { RARITY_OF, type SpeciesId } from "@/game/balance";

const TONE: Record<string, string> = {
  Starter: "text-[#c8bfb0]",
  Novice: "text-[#b7d39a]",
  Common: "text-[#d7c4a2]",
  Uncommon: "text-[#7ec8c4]",
  Rare: "text-[#7eb6e6]",
  Elite: "text-[#c49be0]",
  Epic: "text-[#e07a5a]",
  Ancient: "text-[#d4a15a]",
  Relic: "text-[#e0c36a]",
  Apex: "text-[#f0d78c]",
  Legendary: "text-gold",
  Mythic: "text-[#f3b6c8]",
};

export function RarityName({ id, className = "" }: { id: SpeciesId; className?: string }) {
  const name = RARITY_OF[id];
  return <span className={`font-extrabold ${TONE[name] ?? "text-muted"} ${className}`}>{name}</span>;
}
