const pragueDate = new Intl.DateTimeFormat("en", {
  timeZone: "Europe/Prague", calendar: "gregory", numberingSystem: "latn",
  year: "numeric", month: "2-digit", day: "2-digit"
});

export function dateInPrague() {
  const parts = pragueDate.formatToParts(new Date());
  return ["year", "month", "day"].map(type => parts.find(part => part.type === type)?.value).join("-");
}
