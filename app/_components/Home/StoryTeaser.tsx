import Link from "next/link";
import { assetPath } from "@/app/utils/assetPath";
import styles from "./StoryTeaser.module.scss";

const StoryTeaser = ({ title, photo }: { title: string; photo: string }) => {
  return (
    <section className={styles.teaser}>
      <div
        className={styles.teaser__photo}
        style={photo ? { backgroundImage: `url(${photo})` } : undefined}
      >
        {!photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={assetPath("/images/bee.svg")} alt="" className={styles.teaser__bee} />
        )}
      </div>
      <div>
        <h2>{title}</h2>
        <p>Dovana, kuri užpildė kiekvieną laisvą minutę…</p>
        <Link href="/apie" className={styles.teaser__link}>
          Skaityti →
        </Link>
      </div>
    </section>
  );
};

export default StoryTeaser;
