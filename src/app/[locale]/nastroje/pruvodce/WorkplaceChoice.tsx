import styles from "./workplace-choice.module.css";

export function WorkplaceChoice({ checked, onChange, children }: {
  checked: boolean; onChange: (value: boolean) => void; children: string;
}) {
  return <label className={styles.choice}>
    <input type="checkbox" checked={checked} onChange={event => onChange(event.currentTarget.checked)} />
    {children}
  </label>;
}
