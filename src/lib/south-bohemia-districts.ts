// Public choices on the South Bohemia map. Keep order for existing history entries;
// only the stable key, never free-form address data, can prefill the location.
export const southBohemiaDistricts = [
  ["České Budějovice", 50, 58, "cb"], ["Český Krumlov", 42, 84, "ck"],
  ["Jindřichův Hradec", 82, 40, "jh"], ["Písek", 33, 18, "pi"],
  ["Prachatice", 15, 60, "pt"], ["Strakonice", 15, 36, "st"], ["Tábor", 59, 14, "ta"]
] as const;

export function getSelectedDistrict(params: URLSearchParams) {
  const keys = params.getAll("district");
  if (keys.length !== 1 || params.has("from")) return;
  return southBohemiaDistricts.find(([, , , key]) => key === keys[0])?.[0];
}
