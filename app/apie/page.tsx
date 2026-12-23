import pageData from "../_data/meta";
import { readAbout } from "../utils/content";
import styles from "./page.module.scss";

const page = pageData["About"];

export const metadata = {
  title: page.title,
  description: page.description,
};

export default async function About() {
  const { title, html, photo } = await readAbout();
  return (
    <main>
      <article className={`${styles.article} ${photo ? styles.withPhoto : ""}`}>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" className={styles.photo} />
        )}
        <div className={styles.text}>
          <h1>{title}</h1>
          {html ? (
            <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <p className="note">Istorija jau rašoma…</p>
          )}
        </div>
      </article>
    </main>
  );
}
