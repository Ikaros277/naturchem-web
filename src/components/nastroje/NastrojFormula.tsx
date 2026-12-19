import type { ReactNode } from "react";

type Props = {
  title?: string;
  children: ReactNode;
  note?: string;
};

/** Lay explanation block with a typeset formula line. */
export function NastrojFormula({ title = "Jak to počítáme", children, note }: Props) {
  return (
    <details className="nastroj-formula nastroj-more">
      <summary className="nastroj-formula-title">{title}</summary>
      <div className="nastroj-formula-body">{children}</div>
      {note ? <p className="nastroj-formula-note muted">{note}</p> : null}
    </details>
  );
}
