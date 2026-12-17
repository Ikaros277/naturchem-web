import { NASTROJ_DISCLAIMER } from "@/lib/nastroje/catalog";

type Props = {
  className?: string;
  compact?: boolean;
};

export function NastrojDisclaimer({ className = "", compact = false }: Props) {
  return (
    <aside className={["nastroj-disclaimer", compact ? "nastroj-disclaimer--compact" : "", className].filter(Boolean).join(" ")} role="note">
      <p>
        <strong>Orientační nástroj.</strong> {NASTROJ_DISCLAIMER}
      </p>
    </aside>
  );
}
