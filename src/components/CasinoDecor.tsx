import styles from "./CasinoDecor.module.css";

const CHIPS = [
  { label: "$100", style: { top: "12%", left: "4%" } },
  { label: "$500", style: { top: "68%", left: "8%" } },
  { label: "$1K", style: { top: "22%", right: "6%" } },
  { label: "21", style: { top: "78%", right: "10%" } },
] as const;

const SUITS = ["♠", "♥", "♦", "♣"] as const;

export function CasinoDecor() {
  return (
    <div className={styles.wrap} aria-hidden>
      {CHIPS.map((chip) => (
        <span
          key={chip.label}
          className={styles.chip}
          style={chip.style}
        >
          {chip.label}
        </span>
      ))}
      {SUITS.map((suit, index) => (
        <span
          key={suit}
          className={styles.suit}
          data-suit={suit}
          style={{ animationDelay: `${index * 1.4}s` }}
        >
          {suit}
        </span>
      ))}
      <div className={styles.feltEdge} />
    </div>
  );
}
