import Link from "next/link";
import styles from "./HomeGamblingHighlights.module.css";

const HIGHLIGHTS = [
  {
    icon: "♠",
    title: "High-stakes slots",
    body: "Live bonus buys, max bets, and big-win moments — watch the action unfold in real time on Kick.",
    href: "/bonus-hunts",
    cta: "Track hunts",
  },
  {
    icon: "♦",
    title: "Guess the Balance",
    body: "Call the ending balance during stream. Closest guess wins bragging rights on the live board.",
    href: "/guess-the-balance",
    cta: "Make a guess",
  },
  {
    icon: "♣",
    title: "Community giveaways",
    body: "Type the keyword in chat, get entered, and watch the wheel spin for a winner live on stream.",
    href: "/giveaways",
    cta: "Enter giveaways",
  },
  {
    icon: "♥",
    title: "Wager leaderboard",
    body: "See who is putting in the most action this month. Top wagers get recognized on stream.",
    href: "/leaderboard",
    cta: "View board",
  },
] as const;

export function HomeGamblingHighlights() {
  return (
    <section className={styles.section} aria-labelledby="gambling-highlights">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>The action</p>
        <h2 id="gambling-highlights" className={styles.title}>
          Gambling streams, built for the chat
        </h2>
        <p className={styles.lead}>
          Slots, hunts, guesses, and giveaways — everything runs live so you
          can play along with the community.
        </p>
      </div>

      <ul className={styles.grid}>
        {HIGHLIGHTS.map((item) => (
          <li key={item.title}>
            <article className={styles.card}>
              <span className={styles.icon} aria-hidden>
                {item.icon}
              </span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardBody}>{item.body}</p>
              <Link className={styles.cardLink} href={item.href}>
                {item.cta} →
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
