import Link from "next/link";
import pageData from "./_data/meta";
import { assetPath } from "./utils/assetPath";
import styles from "./not-found.module.scss";

const page = pageData["404"];

export const metadata = {
  title: page.title,
  description: page.description,
};

export default function NotFound() {
  return (
    <main className={styles.notFound}>
      <div className={styles.scene} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={assetPath("/images/tornado.svg")} alt="" className={styles.tornado} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={assetPath("/images/bee.svg")} alt="" className={styles.bee} />
      </div>
      <h1>Puslapis nerastas</h1>
      <p className="hand">Panašu, kad ši bitė pasiklydo ieškodama skaniausių žiedadulkių.</p>
      <Link href="/" className={styles.home}>
        Grįžti į pradžią
      </Link>
    </main>
  );
}
