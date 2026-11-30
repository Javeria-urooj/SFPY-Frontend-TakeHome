import clsx from "clsx";
import ui from "./ui.module.css";

const TONES = ["violet", "teal", "rose", "amber", "blue"] as const;

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
}

/** Deterministic tone so a merchant always gets the same avatar colour. */
function toneFor(seed: string) {
  let hash = 0;
  for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return TONES[hash % TONES.length];
}

export function Avatar({ name, seed, size = 40 }: { name: string; seed?: string; size?: number }) {
  return (
    <span
      className={clsx(ui.avatar, ui[`avatar_${toneFor(seed ?? name)}`])}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.38) }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}
