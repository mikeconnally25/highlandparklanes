"use client";

import { maskUsername } from "@/lib/wagered-leaderboard";
import { useWageredLeaderboard } from "@/hooks/useWageredLeaderboard";
import styles from "./WageredLeaderboard.module.css";

const PRIZES = [3500, 1500, 750, 550, 300, 150, 100, 75, 50, 25] as const;

function formatUpdatedAt(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

function placeLabel(rank: number): string {
  if (rank === 1) return "1st";
  if (rank === 2) return "2nd";
  if (rank === 3) return "3rd";
  return `${rank}th`;
}

function formatPrize(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function WageredLeaderboard() {
  const { data, error, loading } = useWageredLeaderboard();

  const entries = data?.entries ?? [];
  const byRank = new Map(entries.map((entry) => [entry.rank, entry]));

  return (
    <div className={styles.wrap}>
      {data?.periodLabel ? (
        <p className={styles.period}>
          Current month: {data.periodLabel}
          {data.periodStart && data.periodEnd
            ? ` (${data.periodStart} – ${data.periodEnd})`
            : ""}
        </p>
      ) : null}

      {loading && !data ? (
        <p className={styles.status}>Loading leaderboard…</p>
      ) : null}

      {error && !data ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      {!loading && !error && entries.length === 0 ? (
        <p className={styles.status}>
          No wagered leaderboard data for the current month yet.
        </p>
      ) : null}

      <div className={styles.head} aria-hidden>
        <span>Place</span>
        <span>Player</span>
        <span>Wagered</span>
        <span>Prize</span>
      </div>

      <ol className={styles.list} aria-label="Top 10 wagered leaderboard">
        {PRIZES.map((prize, index) => {
          const rank = index + 1;
          const entry = byRank.get(rank);
          return (
            <li
              key={rank}
              className={styles.item}
              data-rank={rank <= 3 ? rank : undefined}
            >
              <span className={styles.rank}>{placeLabel(rank)}</span>
              <span className={styles.userName}>
                {entry ? maskUsername(entry.userName) : "Open"}
              </span>
              <span className={styles.wagered}>{entry ? entry.wagered : "—"}</span>
              <span className={styles.prize}>{formatPrize(prize)}</span>
            </li>
          );
        })}
      </ol>

      <p className={styles.meta}>
        Top 10 wagered this month · auto-refreshes every minute
        {data?.updatedAt ? ` · Updated ${formatUpdatedAt(data.updatedAt)}` : ""}
      </p>

      {error ? (
        <p className={styles.errorInline} role="status">
          Latest refresh failed — showing last loaded data.
        </p>
      ) : null}
    </div>
  );
}
