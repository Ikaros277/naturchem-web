import type { Locale } from "@/lib/i18n/locales";
import { recruitment } from "@/lib/i18n/recruitment";
import { getAuthenticPhoto } from "@/lib/authentic-photos";
import { AuthenticPhoto } from "@/components/AuthenticPhoto";
import styles from "./career.module.css";

export function WorkPhotos({ locale }: { locale: Locale }) {
  const copy = recruitment[locale];
  return <section className={styles.gallery}>
    <h2>{copy.day}</h2>
    <div>{["mereni-emisi", "mereni-hluku", "pristrojove-vybaveni"].map((key, index) => {
      const photo = getAuthenticPhoto(key);
      if (!photo) return null;
      return <figure key={key}>
        <div className={styles.photoFrame}><AuthenticPhoto src={photo.src} position={photo.position} /></div>
        <figcaption>{copy.gallery[index]}</figcaption>
      </figure>;
    })}</div>
  </section>;
}
