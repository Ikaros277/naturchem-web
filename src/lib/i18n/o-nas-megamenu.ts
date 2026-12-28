import type { Locale } from "@/lib/i18n/locales";
import { careerNavLink } from "@/lib/careers";
import { getSalesNavLink } from "@/lib/i18n/nav-content";
import type { ONasMegaMenuGroup } from "@/lib/megamenu-types";

export type { ONasMegaMenuGroup };

export async function getONasMegaGroups(locale: Locale): Promise<readonly ONasMegaMenuGroup[]> {
  const groups = locale === "en" ? (await import("@/lib/o-nas-megamenu-en")).oNasMegaGroupsEn
    : locale === "de" ? (await import("@/lib/o-nas-megamenu-de")).oNasMegaGroupsDe
    : (await import("@/lib/o-nas-megamenu")).oNasMegaGroups;
  return groups.map(group => {
    if (group.id === "spolecnost") return { ...group, links: [...group.links, careerNavLink(locale)] };
    if (group.id === "odbornost") return { ...group, links: [...group.links, getSalesNavLink(locale)] };
    return group;
  });
}
