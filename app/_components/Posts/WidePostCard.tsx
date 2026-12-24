import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/app/types/BlogPost";
import PostMeta from "./PostMeta";
import styles from "./WidePostCard.module.scss";

const WidePostCard = ({ post }: { post: BlogPost }) => {
  const href = `/irasai/${post.slug}`;
  return (
    <article className={`${styles.wide} ${post.thumbnail ? "" : styles.wideNoImage}`}>
      {post.thumbnail && (
        <div className={styles.wide__image}>
          <Image src={post.thumbnail} alt="" fill sizes="(min-width: 920px) 200px, 96px" />
        </div>
      )}
      <div className={styles.wide__body}>
        <h3 className={styles.wide__title}>
          <Link href={href} className="cardLink">{post.title}</Link>
        </h3>
        {post.summary && <p className={styles.wide__summary}>{post.summary}</p>}
        <PostMeta post={post} />
        <span className={styles.wide__more} aria-hidden="true">
          Skaityti →
        </span>
      </div>
    </article>
  );
};

export default WidePostCard;
