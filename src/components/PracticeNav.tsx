import styles from "./practice-nav.module.css";

const paths = [
  ["reference", "Naše realizace"],
  ["typicke-zakazky", "Příklady zadání"],
  ["provozy-a-technologie", "Podle provozu"],
] as const;

export function PracticeNav({ current }: { current: typeof paths[number][0] }) {
  return <nav className={`container ${styles.tabs}`} aria-label="Zakázky a výběr služeb">
    {paths.map(([slug, label]) => <a key={slug} href={`/${slug}/`} aria-current={current === slug ? "page" : undefined}>{label}</a>)}
  </nav>;
}
