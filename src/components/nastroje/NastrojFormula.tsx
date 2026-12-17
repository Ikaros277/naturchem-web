import type { ReactNode } from "react";

type Props = {
  title?: string;
  children: ReactNode;
  note?: string;
};

/** Lay explanation block with a typeset formula line. */
export function NastrojFormula({ title = "Jak to počítáme", children, note }: Props) {
  return (
    <section className="nastroj-formula" aria-label={title}>
      <h2 className="nastroj-formula-title">{title}</h2>
      <div className="nastroj-formula-body">{children}</div>
      {note ? <p className="nastroj-formula-note muted">{note}</p> : null}
    </section>
  );
}
