const year = new Intl.DateTimeFormat("cs-CZ", { timeZone: "Europe/Prague", year: "numeric" });

export function getPragueYear() {
  return year.format(new Date());
}
