import type { Locale } from "@/lib/i18n/locales";
import type { ONasMegaMenuGroup } from "@/lib/megamenu-types";

export type { ONasMegaMenuGroup };

export async function getONasMegaGroups(locale: Locale): Promise<readonly ONasMegaMenuGroup[]> {
  return locale === "en" ? (await import("@/lib/o-nas-megamenu-en")).oNasMegaGroupsEn
    : locale === "de" ? (await import("@/lib/o-nas-megamenu-de")).oNasMegaGroupsDe
    : (await import("@/lib/o-nas-megamenu")).oNasMegaGroups;
}
